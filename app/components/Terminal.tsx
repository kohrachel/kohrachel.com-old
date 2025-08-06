"use client";
import { arraysEqual, getFirstWord } from "app/utils";
import React, { useEffect, useRef, useState } from "react";
import { isValidCommand, MESSAGES } from "./messages";

export default function Terminal() {
  const [path, setPath] = useState("");
  const [messageIndex, setMessageIndex] = useState(0);
  const [input, setInput] = useState("");
  const [terminalMessage, setTerminalMessage] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  const messageData = MESSAGES[messageIndex];
  const { commandMap } = messageData;

  const getAllowedCommands = () => {
    const commandIterator = commandMap?.keys();
    const commandArray = Array.from(commandIterator ?? "");

    return commandArray;
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setInput("");

    if (messageIndex === 0) {
      const isBelieves = input.toUpperCase() === "Y";
      setPath(isBelieves ? "/believes" : "/disbelieves");
      setMessageIndex((prevMessageIndex) => prevMessageIndex + 1);
    }

    /* -- COMMAND LOGIC BELOW -- */

    if (!commandMap) return;

    const commandArray = getAllowedCommands();
    const commandString = commandArray
      .map((commandWithArgs) => getFirstWord(commandWithArgs))
      .join(", ");

    const [userCommand, ...userArgs] = input.split(" ");

    console.log({ userCommand });
    console.log({ userArgs });

    // Invalid command, show list of valid commands
    if (!isValidCommand(userCommand)) {
      setTerminalMessage(
        `Unrecognized command: ${input}\nAllowed commands: ${commandString}`
      );
      return;
    }

    // Command is valid, need to check args
    const commandInfo = commandMap.get(userCommand);
    if (!commandInfo) {
      // Command doesn't exist. Should not happen
      console.error(
        `Command ${userCommand} not found. Should NOT get here. Allowed commands: ${commandString}`
      );
      return;
    }

    const { args, success, hint } = commandInfo;

    console.log({ args });
    console.log({ hint });

    // If this command has no arguments, it is a correct command
    if (!args) {
      setTerminalMessage(success);
      return;
    }

    // Otherwise we check if the arguments match
    if (!hint) {
      console.error(
        `Missing hint for command ${userCommand}. You seem to be hopelessly lost, and I am but a mere mortal. How could I hope to guide you?`
      );
      return;
    }

    if (args.length !== userArgs.length) {
      setTerminalMessage(hint);
      return;
    }

    if (!arraysEqual(args, userArgs)) {
      setTerminalMessage(hint);
      return;
    }

    // Otherwise, valid command and valid args, so success
    setTerminalMessage(success);
  };

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.code !== "Space") return;
      if (messageIndex === 0) return;
      if (!messageData.noActionRequired) return;

      const nextMessageIndex = messageIndex + 1;
      setMessageIndex(nextMessageIndex);
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [messageIndex, messageData.noActionRequired]);
  return (
    <div className="w-screen h-screen p-10">
      <div
        className="w-full h-full rounded-xl outline outline-purple-200 shadow-xl shadow-black/30"
        onClick={() => inputRef.current?.focus()}
      >
        {/* Header */}
        <div className="w-full h-[3.5%] bg-purple-200 rounded-t-xl flex flex-row">
          <div className="flex flex-row items-center ml-2 gap-2">
            <span className="h-3 w-3 bg-[#ff5e57] rounded-full" />
            <span className="h-3 w-3 bg-[#febc2c] rounded-full" />
            <span className="h-3 w-3 bg-[#26c93e] rounded-full" />
          </div>
          <div className="w-full h-full flex justify-center items-centertext-sm font-semibold">
            📁 ~{path}
          </div>
        </div>
        {/* Body */}
        <div className="w-full h-[96.5%] bg-purple-100 rounded-b-xl font-mono p-1 gap-3">
          {messageData.message
            .split("\n")
            .map((chunk: string, index: number) => (
              <p key={index} className="mb-3">
                {chunk}
              </p>
            ))}
          {messageData.showInput && (
            <form onSubmit={handleSubmit}>
              {/* TODO: if it is the first message, onchange should take the first letter of the input and automatically continue to the next step instead of waiting for submit */}
              <input
                ref={inputRef}
                placeholder="type some commands..."
                className="h-6 w-full bg-transparent border-none outline-none mb-3"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                autoFocus
              />
            </form>
          )}
          {terminalMessage.split("\n").map((chunk: string, index: number) => (
            <p key={index} className="mb-3">
              {chunk}
            </p>
          ))}
        </div>
      </div>
    </div>
  );
}
