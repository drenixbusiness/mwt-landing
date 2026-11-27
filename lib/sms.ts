import { SITE } from "./site";

/**
 * SMS consent language shown next to the opt-in checkboxes on the application form.
 * The exact wording (and its version) is stored with every application as proof of
 * opt-in for TCR / carrier review — change CONSENT_VERSION whenever the wording changes.
 */
export const CONSENT_VERSION = "2026-11-27";

const DISCLOSURE =
  "Message frequency varies. Msg & data rates may apply. Reply HELP for help or STOP to opt out at any time. " +
  "Consent is not a condition of employment, of a lease, or of applying.";

export const SMS_CONSENT = {
  /** Non-marketing: application status, scheduling, documents. */
  updates:
    `I agree to receive recruiting and application update text messages from ${SITE.name} at the phone number ` +
    `provided, such as application status, interview and orientation scheduling, and requests for hiring documents. ` +
    DISCLOSURE,
  /** Marketing: new openings and recruiting promotions. */
  marketing:
    `I agree to receive job opportunity and promotional text messages from ${SITE.name} at the phone number ` +
    `provided, such as new driving positions and recruiting promotions. ` +
    DISCLOSURE,
} as const;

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
