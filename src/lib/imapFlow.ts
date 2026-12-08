
import { ImapFlow } from "imapflow";



const email = process.env.EMAIL_ADDRESS?.toString() ?? ''
const email_pass = process.env.EMAIL_PASSWORD?.toString() ?? ''

const client = new ImapFlow({
  host: "imap.gmail.com",
  port: 993,
  secure: true,
  auth: {
    user: email,
    pass: email_pass,
  },
});

await client.connect();
const lock = await client.getMailboxLock("INBOX");
export {client, lock};


// export async function connectImapFlow() {
    


//     const lock = await client.getMailboxLock("INBOX");



// try {
//   for await (const message of client.fetch(
//     { seen: false },
//     { uid: true, source: true }
//   )) {
//     const parsed = await simpleParser(message?.source || "");

//     console.log("Sujet :", parsed.subject);
//     console.log("De :", parsed.from?.text);
//     console.log("Texte :", parsed.text);

//     await client.messageFlagsAdd(message.uid, ["\\Seen"], { uid: true });
//   }
// }catch(error){
//     console.log('error in ImapFlow: ', error);
// } finally {
//   lock.release();
//   await client.logout()
// }
// }

// export async function getEmail() {
    
// }
