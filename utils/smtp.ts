// utils/smtp.ts

import nodemailer, { type Transporter } from "nodemailer";

let transporter: Transporter | undefined;

export const getTransporter = () => {
  const passKey = process.env.ZEPTOMAIL_API_KEY;
  if (!passKey) {
    throw new Error("ZEPTOMAIL_API_KEY must be configured to send email");
  }

  if (!transporter) {
    transporter = nodemailer.createTransport({
      host: "smtp.zeptomail.com",
      port: 587,
      secure: false,
      auth: {
        user: "emailapikey",
        pass: passKey,
      },
      tls: {
        rejectUnauthorized: false,
        ciphers: "SSLv3",
        minVersion: "TLSv1",
      },
    });
  }

  return transporter;
};
