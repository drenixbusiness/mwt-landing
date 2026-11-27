# RingCentral TCR campaign — what to enter

Copy these into RingCentral Admin → Phone System → **SMS / TCR registration** (Brand + Campaign).
Replace `https://YOUR-DOMAIN` with the live site URL. The site must be public (not localhost, no password)
when the campaign is submitted — reviewers open the form, `/privacy` and `/terms`.

## Brand
- Legal name: **MWT Transport LLC** (must match the EIN record exactly)
- Address: 69 Buck Trail Ln, Atoka, TN 38004-2507
- Website: https://YOUR-DOMAIN
- Vertical: Transportation / Logistics

## Campaign
- Use case: **Customer Care** (or "Account Notification"). Non-marketing only — the consent covers
  application messages, so do not register (or send) promotional / job-advertising texts.
- Campaign description:
  > MWT Transport LLC sends text messages to CDL-A truck drivers and owner-operators who apply for driving
  > positions on our website, about their driver application: application status updates, interview
  > scheduling and reminders, and orientation and onboarding instructions. No marketing messages are sent.

### Call to action / message flow (opt-in description)
> Drivers opt in on our website application form at https://YOUR-DOMAIN/apply (the same form is also at
> https://YOUR-DOMAIN/#apply and https://YOUR-DOMAIN/offer#apply).
> The form has one optional, unchecked SMS consent checkbox with this text: "I agree to receive text messages
> from MWT Transport LLC about my CDL driver application, including application status updates, interview
> scheduling and reminders, and orientation and onboarding instructions. Message frequency may vary. Message
> and data rates may apply. Reply STOP to opt out or HELP for assistance. See our Privacy Policy and SMS Terms."
> "Privacy Policy" links to https://YOUR-DOMAIN/privacy and "SMS Terms" to https://YOUR-DOMAIN/terms#sms.
> The application can be submitted without checking the box. Each opt-in is stored with timestamp, IP
> address, page URL and the exact consent wording.

- Privacy Policy URL: https://YOUR-DOMAIN/privacy
- Terms & Conditions URL: https://YOUR-DOMAIN/terms
- Opt-in keywords: (none — web form only). Opt-out: STOP, STOPALL, UNSUBSCRIBE, CANCEL, END, QUIT. Help: HELP.
- Embedded links: No · Phone numbers in messages: Yes · Age-gated: No · Direct lending: No

### Sample messages
1. `MWT Transport LLC: Hi John, we received your driver application. A recruiter will call you today from (704) 661-5180. Reply STOP to opt out.`
2. `MWT Transport LLC: Your orientation is scheduled for Mon 9:00 AM CT at 69 Buck Trail Ln, Atoka, TN. Reply HELP for help, STOP to opt out.`
3. `MWT Transport LLC: Please send a photo of your CDL-A and DOT medical card to finish your application. Reply STOP to opt out.`
4. `MWT Transport LLC: Reminder: your phone interview with our recruiter is tomorrow at 10:00 AM CT. Reply HELP for help, STOP to opt out.`

### Auto-replies (same text as `lib/sms.ts`)
- Opt-in confirmation: `MWT Transport LLC: You are subscribed to MWT Transport Driver Recruiting texts. Msg frequency varies. Msg & data rates may apply. Reply HELP for help, STOP to opt out.`
- HELP: `MWT Transport LLC: For help call (704) 661-5180. Msg frequency varies. Msg & data rates may apply. Reply STOP to opt out.`
- STOP: `MWT Transport LLC: You are unsubscribed and will receive no further messages. Reply START to resubscribe.`

## Rules after approval
- Text only numbers whose application shows `SMS consent: Yes`; the consent covers application messages only — no promotional texts.
- Start every message with "MWT Transport LLC:" and keep "Reply STOP to opt out" in the first message of a conversation.
- Keep opt-in records (the email/Telegram/webhook copy of each application) for at least 4 years.
- If the consent wording in `lib/sms.ts` changes, bump `CONSENT_VERSION`.
