import { getTransporter } from "./smtp";

// Function to send an email

const sendMail = async (to: string, subject: string, html: string) => {
  const from = process.env.EMAIL_FROM;
  if (!from) {
    throw new Error("EMAIL_FROM must be configured to send email");
  }

  return getTransporter().sendMail({
    from,
    to,
    subject,
    html,
  });
};

export { sendMail };
