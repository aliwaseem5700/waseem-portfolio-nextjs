"use client";

import { useState, type FormEvent } from "react";

export default function ContactPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio inquiry from ${name}`);
    const body = encodeURIComponent(`From: ${name} (${email})\n\n${message}`);
    window.location.href = `mailto:aliwaseem5700@gmail.com?subject=${subject}&body=${body}`;
    setSubmitted(true);
  }

  return (
    <div className="space-y-10">
      <header className="space-y-3">
        <p className="text-xs font-semibold tracking-wider text-sky-400 uppercase">
          Get in Touch
        </p>
        <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
          Let&apos;s start a conversation.
        </h1>
        <p className="max-w-2xl text-base text-slate-300">
          Feel free to reach out for collaborations, internships, or just to
          connect.
        </p>
      </header>

      <div className="grid gap-8 md:grid-cols-2">
        {/* Direct Contact Details */}
        <div className="space-y-4 rounded-2xl border border-slate-800 bg-slate-900/60 p-6">
          <h2 className="text-lg font-semibold text-white">Direct Contact</h2>
          <ul className="space-y-4 text-sm text-slate-300">
            <li>
              <span className="block text-xs text-slate-400">Email</span>
              <a
                href="mailto:aliwaseem5700@gmail.com"
                className="font-medium text-sky-400 hover:underline"
              >
                aliwaseem5700@gmail.com
              </a>
            </li>
            <li>
              <span className="block text-xs text-slate-400">Phone</span>
              <a
                href="tel:+918156880491"
                className="font-medium text-slate-200 hover:text-sky-400"
              >
                +91 8156880491
              </a>
            </li>
            <li>
              <span className="block text-xs text-slate-400">LinkedIn</span>
              <a
                href="https://www.linkedin.com/in/waseem-ali-k57003511"
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-sky-400 hover:underline"
              >
                linkedin.com/in/waseem-ali-k57003511 ↗
              </a>
            </li>
            <li>
              <span className="block text-xs text-slate-400">GitHub</span>
              <a
                href="https://github.com/aliwaseem5700"
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-sky-400 hover:underline"
              >
                github.com/aliwaseem5700 ↗
              </a>
            </li>
          </ul>
        </div>

        {/* Contact Form */}
        <form
          onSubmit={handleSubmit}
          className="space-y-4 rounded-2xl border border-slate-800 bg-slate-900/60 p-6"
        >
          <div>
            <label
              htmlFor="name"
              className="block text-xs font-medium text-slate-300"
            >
              Name
            </label>
            <input
              id="name"
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your name"
              className="mt-1.5 w-full rounded-lg border border-slate-700 bg-slate-950 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-sky-500 focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="email"
              className="block text-xs font-medium text-slate-300"
            >
              Email
            </label>
            <input
              id="email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="mt-1.5 w-full rounded-lg border border-slate-700 bg-slate-950 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-sky-500 focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="message"
              className="block text-xs font-medium text-slate-300"
            >
              Message
            </label>
            <textarea
              id="message"
              rows={4}
              required
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Write your message..."
              className="mt-1.5 w-full rounded-lg border border-slate-700 bg-slate-950 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-sky-500 focus:outline-none"
            />
          </div>

          <button
            type="submit"
            className="w-full rounded-xl bg-sky-500 px-5 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-sky-400"
          >
            Send Message
          </button>

          {submitted && (
            <p className="text-xs text-sky-300">
              Opening your email client to send the message to{" "}
              <span className="font-medium">aliwaseem5700@gmail.com</span>.
            </p>
          )}
        </form>
      </div>
    </div>
  );
}
