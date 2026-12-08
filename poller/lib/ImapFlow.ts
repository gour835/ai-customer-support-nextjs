import { ImapFlow } from 'imapflow';

const email = process.env.EMAIL_ADDRESS?.toString() ?? '';
const email_pass = process.env.EMAIL_PASSWORD?.toString() ?? '';

console.log(email, email_pass)

const client: ImapFlow = new ImapFlow({
    host: 'imap.gmail.com',
    port: 993,
    secure: true,
    auth: {
        user: email,
        pass: email_pass
    }
});

await client.connect();
const lock = await client.getMailboxLock("INBOX");
export {client, lock};