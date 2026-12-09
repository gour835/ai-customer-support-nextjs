import nodemailer from "nodemailer";
import transporter from "../lib/NodeMailer.ts";

export async function sendEmails(receiver: string[]) {
    const email = process.env.EMAIL_ADDRESS?.toString();
    if (!email) {
        return { success: false, error: 'email not found' }
    }
    if (!receiver || !receiver.length) {
        return { success: false, error: 'receivers not found' }
    }

    const message = {
        from: email,
        to: receiver,
        subject: "Thanks for your message",
        text: "This is the official reply from ai_customer_support_js ",
        html: "<p>This is the <strong>HTML version</strong> of the email.</p>",
    };

    try {
        const info = await transporter.sendMail(message);

        console.log("Message sent: %s", info.messageId);
        // Preview URL is only available when using an Ethereal test account
        console.log("Preview URL: %s", nodemailer.getTestMessageUrl(info));
    } catch (err) {
        console.error("Error while sending mail:", err);
    }
}