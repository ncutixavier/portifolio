import { contactEmail } from "./data";

// FormSubmit's public endpoint needs one email confirmation before delivery.
// No private email credentials are embedded in this static site.
export const contactEndpoint = `https://formsubmit.co/ajax/${contactEmail}`;

export async function sendContactMessage({ name, email, message }, signal) {
  const response = await fetch(contactEndpoint, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    signal,
    body: JSON.stringify({
      name, email, message,
      _subject: "New portfolio enquiry — Xavier Ncuti",
      _template: "table",
      _honey: "",
    }),
  });
  const result = await response.json();
  if (!response.ok || !(result.success === true || result.success === "true")) {
    throw new Error("The form could not accept your message. Please try again or email me directly.");
  }
  if (/activat|confirm.*email|check.*(?:email|inbox)/i.test(result.message || "")) {
    throw new Error("The contact form is awaiting confirmation. Please email me directly for now.");
  }
  return result;
}
