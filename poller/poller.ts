import { simpleParser } from "mailparser";
import { client } from "./lib/ImapFlow.ts";
import { sendEmails } from "./controllers/transporter.ts";

let running = false;

async function CheckEmails() {
    console.log('poller running')
    if (running) return; // a previous poll is still in progress
    running = true;

    const uids: number[] = [];
    const mails: { uid: number; from: string; subject: string; text: string }[] = [];

    const lock = await client.getMailboxLock("INBOX");
    try {
        await client.noop(); // refresh mailbox state so new mail is visible

        for await (const message of client.fetch(
            { seen: false, not: { from: "no-reply" } },
            { uid: true, source: true }
        )) {
            const parsed = await simpleParser(message.source ?? "");
            console.log('from: ', parsed.from?.text ?? "");
            mails.push({
                uid: message.uid,
                from: parsed.from?.text ?? "",
                subject: parsed.subject ?? "",
                text: parsed.text ?? "",
            });
            uids.push(message.uid);
        }

        if (uids.length) {
            await client.messageFlagsAdd(uids, ["\\Seen"], { uid: true });
            await client.messageFlagsAdd(uids, ["ai-processed"], { uid: true, useLabels: true });

            // for now just the addresses; later pass `mails` to your AI step
            await sendEmails(mails.map(m => m.from));
        }
    } catch (error) {
        console.log("error in ImapFlow: ", error);
    } finally {
        lock.release();
        running = false;
    }
}

setInterval(CheckEmails, 5000);