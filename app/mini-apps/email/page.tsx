"use client";

import { Dispatch, SetStateAction, useState } from "react";

const EMAILS = [
  {
    from: "alice@gmail.com",
    to: "bob@gmail.com",
    subject: "My First Email",
    body: "Hi!\nThis is the first email I'm sending from this account\nBest,\nAlice",
    sentAt: new Date(),
  },
  {
    from: "carol@gmail.com",
    to: "bob@gmail.com",
    subject: "Recurring Team Meeting",
    body: "Hello all,\nReminder email for our team meeting on Monday. See you all at our regular meeting room\nRegards,\nCarol",
    sentAt: new Date(),
  },
  {
    from: "doe@gmail.com",
    to: "bob@gmail.com",
    subject: "Some Random Junk Mail",
    body: "Hello,\nWe are a totally legit company and your information is totally not leaked on the internet",
    sentAt: new Date(),
  },
];

type EmailType = {
  from: string;
  to: string;
  subject: string;
  body: string;
  sentAt: Date;
};

export default function Email() {
  const EMAIL_LIST = EMAILS;
  const [activeEmailSubject, setActiveEmailSubject] = useState("");

  const activeEmail = EMAIL_LIST.find(
    ({ subject }) => subject === activeEmailSubject
  );

  return (
    <div className="flex h-screen">
      {/* Email List */}
      <div className="w-1/5 flex flex-col gap-3">
        {EMAIL_LIST.map((email, index) => (
          <EmailSidebarListItem
            key={index}
            from={email.from}
            to={email.to}
            subject={email.subject}
            sentAt={email.sentAt}
            activeEmail={activeEmailSubject}
            setActiveEmail={setActiveEmailSubject}
          />
        ))}
      </div>

      {/* Active email */}
      <ActiveEmail email={activeEmail || EMAIL_LIST[0]} />
    </div>
  );
}

type EmailSidebarListItemType = Omit<EmailType, "body"> & {
  activeEmail: string;
  setActiveEmail: Dispatch<SetStateAction<string>>;
};

function EmailSidebarListItem({
  subject,
  from,
  activeEmail,
  setActiveEmail,
}: EmailSidebarListItemType) {
  return (
    <div className="flex gap-1">
      <input
        type="checkbox"
        checked={activeEmail === subject}
        onChange={() => setActiveEmail(subject)}
        id={subject}
      />
      <label
        className="flex flex-col gap-1 w-full bg-yellow-300"
        htmlFor={subject}
      >
        <p>{from}</p>
        <p>{subject}</p>
      </label>
    </div>
  );
}

type ActiveEmailProps = {
  email: EmailType;
};

function ActiveEmail({ email }: ActiveEmailProps) {
  const { from, to, subject, body, sentAt } = email;

  console.log({ body });

  return (
    <div className="flex flex-col p-4 gap-5 w-full h-full bg-blue-300">
      {/* Email header area */}
      <div className="flex flex-col gap-2">
        <p>From: {from}</p>
        <p>To: {to}</p>
        <p>Subject: {subject}</p>
        <p>Sent at: {sentAt.toISOString()}</p>
      </div>

      {/* Email content area */}
      <div className="flex flex-col gap-1 border-solid border-black border-2 p-1">
        {body.split("\n").map((block, index) => (
          <p key={index}>{block}</p>
        ))}
      </div>
    </div>
  );
}
