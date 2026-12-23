import assert from 'node:assert/strict'
import { request } from 'node:http'
import test from 'node:test'

// Against a local production build with no mail settings. No external requests.
function get(path, host = 'www.donnagabriel.com') {
  return new Promise((resolve, reject) => {
    const req = request({
      hostname: '127.0.0.1', port: 3000, path, headers: { Host: host },
    }, res => {
      const chunks = []
      res.on('data', chunk => chunks.push(chunk))
      res.on('end', () => resolve({ status: res.statusCode, headers: res.headers, data: Buffer.concat(chunks) }))
    })
    req.on('error', reject)
    req.end()
  })
}

test('both Australian hosts redirect permanently with path and query intact', async () => {
  for (const host of ['donnagabriel.com.au', 'www.donnagabriel.com.au']) {
    for (const path of ['/', '/after-hours?ref=flyer']) {
      const { status, headers } = await get(path, host)
      assert.equal(status, 308)
      assert.equal(new URL(headers.location).href, 'https://www.donnagabriel.com' + path)
    }
  }
})

test('unconfigured home offers working links without a form, widget or placeholder', async () => {
  const { data, status } = await get('/')
  const html = data.toString()
  assert.equal(status, 200)
  assert.match(html, /href="mailto:donna@donnagabriel\.com\.au"/)
  for (const title of ['Have a chat with Donna', 'Discuss training', 'Discuss a workshop']) {
    assert.ok(html.includes(title))
    assert.ok(html.includes('mailto:donna@donnagabriel.com.au?subject=' + encodeURIComponent(title)))
  }
  assert.match(html, /href="\/after-hours"/)
  assert.match(html, /Brooke L\./)
  assert.match(html, /Elana T\./)
  assert.doesNotMatch(html, /<form|<iframe|calendly|href="https:\/\/cal\.com|Testimonial content to be added|Testimonials\.tsx|add-your-google/)
})

test('sitemap, canonical pages, event enquiry and privacy are accessible without scripts', async () => {
  const sitemap = (await get('/sitemap.xml')).data.toString()
  assert.doesNotMatch(sitemap, /#/)
  assert.match((await get('/robots.txt')).data.toString(), /https:\/\/www\.donnagabriel\.com\/sitemap.xml/)
  for (const path of ['/', '/after-hours', '/after-hours/first-visit', '/privacy']) {
    const { status, data } = await get(path)
    assert.equal(status, 200)
    const html = data.toString()
    const url = 'https://www.donnagabriel.com' + path
    assert.ok(sitemap.includes('<loc>' + url + '</loc>'))
    assert.equal(new URL(html.match(/rel="canonical" href="([^"]+)"/)[1]).href, url)
    assert.equal(html.match(/<h1\b/g).length, 1)
    assert.doesNotMatch(html, /<iframe|calendly/i)
    assert.match(html, /href="\/after-hours\/first-visit"/)
    if (path === '/after-hours/first-visit') {
      assert.match(html, /Sound and lighting/)
      assert.match(html, /Open email draft/)
      assert.equal(html.match(/type="checkbox"/g).length, 6)
    }
    if (path === '/after-hours') {
      assert.match(html, /facebook\.com\/AfterHoursEventsMelbourne/)
      assert.match(html, /mailto:donna@donnagabriel\.com\.au\?subject=/)
    }
  }
})

test('the icon and social card are PNGs with the advertised sizes', async () => {
  assert.equal((await get('/favicon.ico')).headers.location, '/icon')
  for (const [path, width, height] of [['/icon', 64, 64], ['/opengraph-image', 1200, 630]]) {
    const { data, headers } = await get(path)
    assert.match(headers['content-type'], /image\/png/)
    assert.equal(data.readUInt32BE(16), width)
    assert.equal(data.readUInt32BE(20), height)
  }
})

test('no custom booking page or retired scheduling widget', async () => {
  assert.equal((await get('/book')).status, 404)
})
