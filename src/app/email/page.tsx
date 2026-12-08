import { getEmail } from "@/actions/email";
import { connection } from "next/server";
import { Suspense } from "react";


 async function EmailList() {
    await connection()
    console.log("PAGE RENDER");
    const res = await getEmail();
    console.log("PAGE DONE");
    const emails = res.success ? res.emails : [];

    return (
        <div>
            <h1>Emails</h1>
            {emails?.map((email, idx) => (
                <div key={idx}>{email.from}</div>
            ))}
        </div>
    );
}

export default async function page(){
    return (
        <Suspense fallback={<>loading...</>}>
            <EmailList/>
        </Suspense>
    )
}