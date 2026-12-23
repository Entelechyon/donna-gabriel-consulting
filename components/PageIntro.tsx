import Icon from './Icon'

export default function PageIntro({ parent, href, title, children }: {
  parent: string; href: string; title: string; children: React.ReactNode
}) {
  return (
    <header className="bg-teal-mist">
      <div className="inner pt-4 pb-8 sm:pt-7 sm:pb-12">
        <a href={href} className="text-link mb-4"><Icon name="back" size={18} />{parent}</a>
        <h1 className="page-title">{title}</h1>
        <div className="lead mt-4 max-w-[38rem]">{children}</div>
      </div>
    </header>
  )
}
