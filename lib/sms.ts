import { SITE } from "./site";

/**
 * SMS consent language shown inside the opt-in checkbox on the application form.
 * The exact wording (and its version) is stored with every application as proof of
 * opt-in for TCR / carrier review — change CONSENT_VERSION whenever the wording changes.
 * The form renders "SMS Terms" and "Privacy Policy" in SMS_CONSENT_LINKS as links.
 */
export const CONSENT_VERSION = "2026-11-27c";

export const SMS_CONSENT =
  `I agree to receive text messages from ${SITE.name} about my CDL driver application, including application ` +
  `status updates, interview scheduling and reminders, and orientation and onboarding instructions. ` +
  `Message frequency may vary. Message and data rates may apply. Reply STOP to opt out or HELP for assistance.`;

export const SMS_CONSENT_LINKS = "See our Privacy Policy and SMS Terms.";

/** Auto-replies to configure in RingCentral (see docs/tcr-campaign.md). */
export const SMS_REPLIES = {
  optIn:
    `${SITE.name}: You are subscribed to ${SITE.smsProgram} texts. Msg frequency varies. Msg & data rates may apply. ` +
    `Reply HELP for help, STOP to opt out.`,
  help:
    `${SITE.name}: For help call ${SITE.phoneDisplay}. Msg frequency varies. Msg & data rates may apply. ` +
    `Reply STOP to opt out.`,
  stop: `${SITE.name}: You are unsubscribed and will receive no further messages. Reply START to resubscribe.`,
} as const;
