import { NextResponse } from "next/server";
import { isValidEmail } from "@/../utils/check-email";

export async function POST(request: Request) {
  const serviceId = process.env.EMAILJS_SERVICE_ID;
  const templateId = process.env.EMAILJS_TEMPLATE_ID;
  const publicKey = process.env.EMAILJS_PUBLIC_KEY;
  const recipientEmail = process.env.CONTACT_RECIPIENT_EMAIL;

  if (
    !serviceId ||
    !templateId ||
    !publicKey ||
    !recipientEmail ||
    !isValidEmail(recipientEmail)
  ) {
    return NextResponse.json(
      { error: "Contact form is not configured yet." },
      { status: 503 },
    );
  }

  let input: { name?: unknown; email?: unknown; message?: unknown };
  try {
    input = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Invalid request body." },
      { status: 400 },
    );
  }

  const name = typeof input.name === "string" ? input.name.trim() : "";
  const email = typeof input.email === "string" ? input.email.trim() : "";
  const message = typeof input.message === "string" ? input.message.trim() : "";

  if (
    !name ||
    name.length > 100 ||
    !isValidEmail(email) ||
    email.length > 100 ||
    !message ||
    message.length > 500
  ) {
    return NextResponse.json(
      { error: "Enter a valid name, email, and message." },
      { status: 400 },
    );
  }

  let emailJsResponse: Response;
  try {
    emailJsResponse = await fetch(
      "https://api.emailjs.com/api/v1.0/email/send",
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          service_id: serviceId,
          template_id: templateId,
          user_id: publicKey,
          template_params: {
            to_email: recipientEmail,
            from_name: name,
            email,
            message,
          },
        }),
      },
    );
  } catch (error) {
    console.error("EmailJS contact request failed:", error);
    return NextResponse.json(
      { error: "Message could not be sent. Please try again later." },
      { status: 502 },
    );
  }

  if (!emailJsResponse.ok) {
    console.error("EmailJS contact submission failed:", emailJsResponse.status);
    return NextResponse.json(
      { error: "Message could not be sent. Please try again later." },
      { status: 502 },
    );
  }

  return NextResponse.json({ success: true });
}
