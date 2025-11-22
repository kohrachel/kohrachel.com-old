"use client";

import { Dispatch, SetStateAction, useEffect, useState } from "react";

const EMAILS: EmailType[] = [
  {
    from: "alice@gmail.com",
    to: "bob@gmail.com",
    subject: "My First Email",
    body: "Hi!\nThis is the first email I'm sending from this account\nBest,\nAlice",
    sentAt: new Date(),
    isRead: true,
  },
  {
    from: "carol@gmail.com",
    to: "bob@gmail.com",
    subject: "Recurring Team Meeting",
    body: "Hello all,\nReminder email for our team meeting on Monday. See you all at our regular meeting room\nRegards,\nCarol",
    sentAt: new Date(),
    isRead: false,
  },
  {
    from: "doe@gmail.com",
    to: "bob@gmail.com",
    subject: "Some Random Junk Mail",
    body: "Hello,\nWe are a totally legit company and your information is totally not leaked on the internet",
    sentAt: new Date(),
    isRead: false,
  },
];

type EmailType = {
  from: string;
  to: string;
  subject: string;
  body: string;
  sentAt: Date;
  isRead: boolean;
};

export default function Email() {
  const [emailList, setEmailList] = useState(EMAILS);
  const [activeEmailSubject, setActiveEmailSubject] = useState("");
  const [selectedEmailSubjects, setSelectedEmailSubjects] = useState<string[]>(
    []
  );

  const activeEmail = emailList.find(
    ({ subject }) => subject === activeEmailSubject
  );

  const markUnread = () => {
    // iterate over the selectedEmailSubjects array
    // for each selectedEmail in the array
    // update the corresponding email in EMAIL_LIST -- how?
    // find the corresponding email -> can you search a JSON object by a field?
    selectedEmailSubjects.forEach((selectedEmailSubject) => {
      const curEmail = emailList.find(
        ({ subject }) => subject === selectedEmailSubject
      );

      if (!curEmail) return;

      const updatedEmail = {
        ...curEmail,
        isRead: !curEmail.isRead,
      };

      setEmailList((prevEmailList) => [
        ...prevEmailList.filter(
          ({ subject }) => subject !== selectedEmailSubject
        ),
        updatedEmail,
      ]);
    });
  };

  useEffect(() => console.log(emailList), [emailList]);

  return (
    <div className="flex h-screen">
      {/* Email List */}
      <div className="w-1/5 flex flex-col gap-3 p-4">
        {emailList.map((email, index) => (
          <EmailSidebarListItem
            key={index}
            from={email.from}
            to={email.to}
            subject={email.subject}
            sentAt={email.sentAt}
            isRead={email.isRead}
            selectedEmailSubjects={selectedEmailSubjects}
            setActiveEmailSubject={setActiveEmailSubject}
            setSelectedEmailSubjects={setSelectedEmailSubjects}
          />
        ))}

        <p>Selected emails: {selectedEmailSubjects}</p>
        <button onClick={markUnread}>Mark Unread</button>
      </div>

      {/* Active email */}
      <ActiveEmail email={activeEmail || emailList[0]} />
    </div>
  );
}

type EmailSidebarListItemType = Omit<EmailType, "body"> & {
  setActiveEmailSubject: Dispatch<SetStateAction<string>>;
  selectedEmailSubjects: string[];
  setSelectedEmailSubjects: Dispatch<SetStateAction<string[]>>;
};

function EmailSidebarListItem({
  isRead,
  subject,
  from,
  setActiveEmailSubject,
  selectedEmailSubjects,
  setSelectedEmailSubjects,
}: EmailSidebarListItemType) {
  const isEmailSelected = !!selectedEmailSubjects.find(
    (curSubject) => curSubject === subject
  );
  const [isEmailRead, setIsEmailRead] = useState(isRead);
  return (
    <div
      className={`flex gap-1 ${isEmailRead ? "bg-stone-500" : "bg-stone-100"}`}
    >
      <input
        type="checkbox"
        checked={isEmailSelected}
        onChange={() => {
          setActiveEmailSubject(subject);
          setIsEmailRead(true);
          setSelectedEmailSubjects((prevSelectedEmailSubjects) =>
            isEmailSelected
              ? prevSelectedEmailSubjects.filter(
                  (curSubject) => curSubject !== subject
                )
              : [...prevSelectedEmailSubjects, subject]
          );
        }}
        id={subject}
      />
      <label className="flex flex-col gap-1 w-full" htmlFor={subject}>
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
