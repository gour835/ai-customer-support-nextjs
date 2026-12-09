import nodemailer from "nodemailer";


const email = process.env.EMAIL_ADDRESS?.toString() ?? '';
const email_pass = process.env.EMAIL_PASSWORD?.toString() ?? '';

const transporter = nodemailer.createTransport({
  host: "smtp.gmail.com",
  port: 465,
  secure: true,
  auth: {
    user: email,
    pass: email_pass,
  },
});

export default transporter;