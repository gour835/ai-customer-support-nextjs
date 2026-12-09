import { simpleParser } from "mailparser";
import { client, lock } from "./lib/ImapFlow.ts";
import type { Email_Message_Props } from "./types/email.ts";

async function CheckEmails() {
    const uids: number[] = [];

    try {
        for await (const message of client.fetch(
            { 
                seen: false, 
                not: {from: 'no-reply'}
            },
            { uid: true, source: true }
        )) {
            const parsed = await simpleParser(message?.source ?? "");
            const from = parsed.from?.text ?? '';
            // console.log("Sujet :", parsed.subject);
            console.log("De :", from);
            // console.log("Texte :", parsed.text);

            // emails.push({
            //     from: parsed.from?.text ?? '',
            //     subject: parsed.subject ?? '',
            //     message: parsed.text ?? '',
            // })

            uids.push(message.uid);

        }
        if (uids.length) {
            await client.messageFlagsAdd(uids, ["\\Seen"], { uid: true });
            await client.messageFlagsAdd(uids, ["ai-processsed"], { uid: true, useLabels: true });

        }


    } catch (error) {
        console.log('error in ImapFlow: ', error);

    } finally {
        lock.release();
        // await client.logout()

    }
}



async function start() {
    setInterval(() => {
        console.log('here is the poller');
        CheckEmails()
    }, 5000);
}

start();