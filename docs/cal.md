# Set up Donna’s three Cal.com links

**While the current website is live**, block 25 December 2026 in Donna’s existing scheduler and check the old public link in a private window. Changing the website or Cal.com will not close an old booking link. Review any existing holiday appointments with Donna.

## 1. Set Donna’s calendar and appearance

1. Sign in to [Cal.com](https://app.cal.com/) using an individual account Donna controls. In **Settings → My account → General**, select `Australia/Melbourne` so daylight saving is handled automatically.
2. Under [Calendars](https://app.cal.com/settings/my-account/calendars), connect the calendar Donna uses. Select it under **Add events to**. Enable **Check for conflicts** for that calendar and any others that should block her time.
3. Open **Availability** and choose one schedule for all three links. Set its time zone to Melbourne, enter Donna’s actual weekly hours and save.
4. In **Profile**, use Donna Gabriel and her approved portrait. In [Appearance](https://cal.com/help/quick-start/customization), use the site’s deep teal `#10635B` for the light theme. If using system appearance, preview the dark theme with the existing orange `#F7941D` and check that button labels remain legible. Cal.com controls the hosted page layout.

## 2. Block Victorian public holidays

1. Open [Settings → My account → Out of office → Holidays](https://cal.com/help/availabilities/holidays). Select **Australia**. An enabled holiday switch blocks bookings. Check all listed holidays against Business Victoria’s [2026 dates](https://business.vic.gov.au/business-information/public-holidays/victorian-public-holidays-2026) and [2027 dates](https://business.vic.gov.au/business-information/public-holidays/victorian-public-holidays-2027).
2. Check Christmas Day, Boxing Day and the additional holiday on 28 December 2026. Also check New Year’s Day, Victorian Labour Day, Melbourne Cup Day, the Friday before the AFL Grand Final and observed Christmas holidays in 2027. Recheck when the AFL date is confirmed and before opening each new year.
3. For any missing dates, go to **Availability → Donna’s schedule → Date overrides → Add an override**. Select the dates, choose **Mark unavailable (All day)**, then **Save override** and **Save**. [Overrides](https://cal.com/features/date-overrides) apply to every link using that schedule. Repeat for any other schedule in use.
4. Review any conflict warning. Holiday blocks prevent new bookings. They leave existing appointments in place.

## 3. Create three personal links

In [Links → New booking link](https://cal.com/help/event-types/create-first-event), create each link separately. Use the titles below, set the length, select the shared schedule and save. Ask Donna to confirm the length and format of the last two conversations before enabling them.

| Public title | What to show | Vercel variable |
| --- | --- | --- |
| Have a chat with Donna | Free, 30-minute phone call | `CAL_CHAT_URL` |
| Discuss training | For individuals, families and support workers | `CAL_TRAINING_URL` |
| Discuss a workshop | For schools and organisations | `CAL_WORKSHOP_URL` |

For a call that Donna makes, set [Location](https://cal.com/help/event-types/how-to-add-location) to **Attendee phone number**. Remove any default video option. Check that the number is requested only once. Keep questions short and avoid requesting diagnoses, funding identifiers or payment details. Confirm Donna’s minimum notice and time between calls.

## 4. Connect and check the preview

1. Copy the **public** URL for each saved link. Each must point to a different booking page in the form `https://cal.com/handle/slug`. Use the actual links without tracking parameters. No Cal.com API key is needed.
2. In Vercel, open **donna-gabriel-consulting → Settings → Environment Variables**. Add the three URLs under the names above for **Preview**, scoped to `fix/events-and-enquiries`. Redeploy that preview.
3. On a phone, open the preview in a private window signed out of Cal.com. Signed-in hosts can override availability. Check all three buttons lead to the correct name, duration, format and booking form. Set the visitor time zone to Melbourne. Check an ordinary available day, a busy time and the holidays inside the booking window.
4. With Donna’s agreement, make one test appointment using your own details. Check that it appears once on her calendar, blocks the same time on the other links and can be cancelled. Cancel the test and confirm the slot reopens.
5. For a separately approved release, copy the verified links to **Production** before building. Retire the old links once the new ones work and existing appointments have been accounted for.
