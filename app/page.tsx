
"use client";

import { useEffect, useRef, useState } from "react";

type Message = {
  role: "user" | "assistant";
  content: string;
};

export default function Home() {
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading]);

  async function sendMessage(text = message) {
    const trimmed = text.trim();

    if (!trimmed || isLoading) return;

    setMessages((previous) => [
      ...previous,
      { role: "user", content: trimmed },
    ]);
    setMessage("");
    setError("");
    setIsLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ message: trimmed }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "The request failed.");
      }

      setMessages((previous) => [
        ...previous,
        { role: "assistant", content: data.reply },
      ]);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong. Please try again."
      );
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <main className="flex min-h-screen bg-slate-950 text-white">
      <aside className="hidden w-64 shrink-0 border-r border-slate-800 bg-slate-900 p-5 md:flex md:flex-col">
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-blue-400">
            SamgroTech<span className="text-white">.</span>
          </h1>
          <p className="mt-1 text-xs text-slate-400">AI ASSISTANT</p>
        </div>

        <button
          onClick={() => {
            setMessages([]);
            setError("");
          }}
          className="rounded-xl bg-blue-600 px-4 py-3 text-left font-medium hover:bg-blue-500"
        >
          + New Chat
        </button>

        <p className="mb-3 mt-8 text-xs font-semibold uppercase tracking-wider text-slate-500">
          Workspace
        </p>

        <nav className="space-y-2 text-sm text-slate-300">
          <div className="rounded-lg bg-slate-800 px-3 py-3">◈ Conversations</div>
          <div className="rounded-lg px-3 py-3">✦ AI Tools</div>
          <div className="rounded-lg px-3 py-3">▤ Documents</div>
          <div className="rounded-lg px-3 py-3">⚙ Settings</div>
        </nav>

        <div className="mt-auto border-t border-slate-800 pt-5">
          <p className="font-semibold">SamgroTech Solutions</p>
          <p className="mt-1 text-xs text-slate-500">
            Technology for tomorrow.
          </p>
        </div>
      </aside>

      <section className="flex min-h-screen min-w-0 flex-1 flex-col">
        <header className="flex items-center justify-between border-b border-slate-800 px-5 py-4 md:px-8">
          <div>
            <h2 className="text-lg font-semibold">AI Assistant</h2>
            <p className="text-xs text-slate-400">
              Your intelligent workspace
            </p>
          </div>
          <div className="flex items-center gap-2 text-sm text-emerald-400">
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
            Assistant ready
          </div>
        </header>

        <div className="flex-1 overflow-y-auto px-4 py-8 md:px-10">
          <div className="mx-auto max-w-3xl">
            {messages.length === 0 ? (
              <div className="py-8">
                <div className="mb-8 text-center">
                  <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-600 text-3xl font-bold shadow-lg shadow-blue-900/40">
                    ✦
                  </div>
                  <h1 className="text-3xl font-bold md:text-4xl">
                    Welcome to <span className="text-blue-400">SamgroTech AI</span>
                  </h1>
                  <p className="mt-3 text-slate-400">
                    What would you like to work on today?
                  </p>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  {[
                    ["⌘", "Programming", "Help me write and debug code."],
                    ["✧", "Creative ideas", "Help me develop a creative idea."],
                    ["▣", "Business", "Help me grow my technology business."],
                    ["◎", "Research", "Help me research a topic."],
                  ].map(([icon, title, prompt]) => (
                    <button
                      key={title}
                      onClick={() => setMessage(prompt)}
                      className="rounded-2xl border border-slate-800 bg-slate-900 p-5 text-left transition hover:border-blue-500 hover:bg-slate-800"
                    >
                      <span className="text-2xl text-blue-400">{icon}</span>
                      <h3 className="mt-3 font-semibold">{title}</h3>
                      <p className="mt-1 text-sm text-slate-400">{prompt}</p>
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              <div className="space-y-6">
                {messages.map((item, index) => (
                  <div
                    key={index}
                    className={`flex ${
                      item.role === "user" ? "justify-end" : "justify-start"
                    }`}
                  >
                    <div
                      className={`max-w-[90%] whitespace-pre-wrap rounded-2xl px-5 py-4 text-sm leading-7 ${
                        item.role === "user"
                          ? "bg-blue-600 text-white"
                          : "border border-slate-800 bg-slate-900 text-slate-100"
                      }`}
                    >
                      {item.role === "assistant" && (
                        <p className="mb-2 text-xs font-bold text-blue-400">
                          ✦ SAMGROTECH AI
                        </p>
                      )}
                      {item.content}
                    </div>
                  </div>
                ))}

                {isLoading && (
                  <div className="rounded-2xl border border-slate-800 bg-slate-900 px-5 py-4 text-sm text-blue-300">
                    SamgroTech AI is thinking...
                  </div>
                )}
                <div ref={bottomRef} />
              </div>
            )}

            {error && (
              <p className="mt-5 rounded-xl border border-red-900 bg-red-950/40 p-4 text-sm text-red-300">
                {error}
              </p>
            )}
          </div>
        </div>

        <div className="border-t border-slate-800 bg-slate-950 px-4 py-5 md:px-8">
          <form
            className="mx-auto flex max-w-3xl items-center gap-3 rounded-2xl border border-slate-700 bg-slate-900 p-2"
            onSubmit={(event) => {
              event.preventDefault();
              void sendMessage();
            }}
          >
            <input
              value={message}
              onChange={(event) => setMessage(event.target.value)}
              placeholder="Message SamgroTech AI..."
              disabled={isLoading}
              className="min-w-0 flex-1 bg-transparent px-3 py-3 text-sm text-white outline-none placeholder:text-slate-500"
            />
            <button
              type="submit"
              disabled={!message.trim() || isLoading}
              className="rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold hover:bg-blue-500 disabled:cursor-not-allowed disabled:opacity-40"
            >
              {isLoading ? "Sending..." : "Send"}
            </button>
          </form>
          <p className="mt-3 text-center text-xs text-slate-500">
            SamgroTech AI can make mistakes. Check important information.
          </p>
        </div>
      </section>
    </main>
  );
}
