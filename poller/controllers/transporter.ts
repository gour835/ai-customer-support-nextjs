import transporter from "../lib/NodeMailer.ts";
import type { AI_Email_Message_Props } from "../types/email.ts";
import { getAiEmailResponse } from "../ai.ts";
import { client } from "../lib/ImapFlow.ts";
import { db } from "../src/prisma/db.ts";

export async function sendEmails(mails: AI_Email_Message_Props[]) {
    const email = process.env.EMAIL_ADDRESS?.toString();
    if (!email) {
        return { success: false, error: 'email not found' }
    }
    if (!mails || !mails.length) {
        return { success: false, error: 'receivers not found' }
    }

    mails.map(async (mail) => {
        const name = mail.from?.match(/^"?([^"<]*?)"?\s*</)?.[1]?.trim() ?? "";

        const mailBody = `
        ${mail.message}
        thanks,
        ${name}
        `;

        let text = "This is the official reply from ai_customer_support_js ";

        const AiResponse = await getAiEmailResponse(mailBody);

        if (AiResponse.success && AiResponse.result?.output?.draftReply && AiResponse.result?.output?.category && AiResponse.result?.output?.urgency) {
            text = AiResponse.result?.output?.draftReply;
            await client.messageFlagsAdd(mail.uid, [AiResponse.result?.output?.category, AiResponse.result?.output?.urgency], { uid: true, useLabels: true })

            await db.orm.public.messages.create({
                uid: String(mail.uid),
                from: mail.from,
                message: mail.message,
                category: AiResponse.result.output.category,
                urgency: AiResponse.result.output.urgency,
                reply: AiResponse.result.output.draftReply
            })
        }

        const message = {
            from: email,
            to: mail.from,
            subject: "Thanks for your message",
            html: text,
        };
        try {
            const info = await transporter.sendMail(message);

            console.log("Message sent: %s", info.messageId);

        } catch (err) {
            console.error("Error while sending mail:", err);
        }
    });
}