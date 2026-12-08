import express, { type Request, type Response } from 'express';
import type { Email_Message_Props } from '../types/email.ts';
import { client, lock } from '../lib/ImapFlow.ts';
import { simpleParser } from 'mailparser';

const ImapFlowRouter = express.Router({ caseSensitive: true, strict: true });

ImapFlowRouter.get('/', (req: Request, res: Response)=>{
    res.status(200).json({message: 'hello this is to test the express router'})
})

ImapFlowRouter.get('/get', async (req: Request, res: Response)=>{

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
        
    return res.send('hello')
});
export default ImapFlowRouter;