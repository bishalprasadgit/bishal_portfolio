/**
 * Contact link builders. Kept separate from components so the URL formats
 * live in one place and every value is encoded properly.
 */

const DEFAULT_SUBJECT = "Hello from your portfolio";

/** Opens a Gmail compose window in the browser; works without any mail app installed. */
export function gmailComposeUrl(email: string, subject = DEFAULT_SUBJECT): string {
  const params = new URLSearchParams({ view: "cm", fs: "1", to: email, su: subject });
  return `https://mail.google.com/mail/?${params.toString()}`;
}

/** Opens the visitor's default email app (only works if one is configured). */
export function mailtoUrl(email: string, subject = DEFAULT_SUBJECT): string {
  return `mailto:${email}?subject=${encodeURIComponent(subject)}`;
}
