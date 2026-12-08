'use server'

import { Email_Message_Props } from "@/app/lib/types";
import {client, lock } from "@/lib/imapFlow";
import { simpleParser } from "mailparser";



export async function getEmail() {
    const emails: Email_Message_Props[] = [];
    const uids: number[] = [];

    try {
        for await (const message of client.fetch(
            { seen: false },
            { uid: true, source: true }
        )) {
            const parsed = await simpleParser(message?.source ?? "");

            console.log("Sujet :", parsed.subject);
            console.log("De :", parsed.from?.text);
            console.log("Texte :", parsed.text);

            emails.push({
                from: parsed.from?.text ?? '',
                subject: parsed.subject ?? '',
                message: parsed.text ?? '',
            })
            uids.push(message.uid);

        }
        // await client.messageFlagsAdd(message.uid, ["\\Seen"], { uid: true });
        if (uids.length) {
            await client.messageFlagsAdd(uids, ["ai-processsed"], { uid: true, useLabels: true });
            
        }
        
        return { success: true, emails };
    } catch (error) {
        console.log('error in ImapFlow: ', error);
        return { success: false, error }
    } finally {
        lock.release();
        // await client.logout()

    }
}