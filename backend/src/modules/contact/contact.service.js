import AppError from "../../utils/AppError.js";

export const sendContactMessage = async ({ name, email, company, message }) => {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  const from = process.env.CONTACT_FROM_EMAIL?.trim();
  const to = process.env.CONTACT_TO_EMAIL?.trim();

  if (!apiKey || !from || !to) {
    throw new AppError("The contact form is currently unavailable.", 503);
  }

  const text = [
    "New message from the Client Flex contact form.",
    "",
    `Name: ${name}`,
    `Email: ${email}`,
    `Company: ${company || "Not provided"}`,
    "",
    "Message:",
    message,
  ].join("\n");

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: email,
        subject: "New Client Flex contact message",
        text,
      }),
      signal: AbortSignal.timeout(10000),
      redirect: "error",
    });

    if (!response.ok) {
      // Log only the provider status, never credentials or message contents.
      console.error("Resend contact request failed:", response.status);
      throw new Error("Email request rejected");
    }

    const result = await response.json();
    if (!result.id) throw new Error("Missing email ID");
  } catch {
    throw new AppError("Unable to send your message right now. Please try again later.", 502);
  }
};
