"use client";

import { Camera, Code2, Link2, Mail, Phone, Send } from "lucide-react";
import { FormEvent, useState } from "react";
import { SubpageHeader } from "./subpage-header";

export function ContactPage() {
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [message, setMessage] = useState("");

  async function submitForm(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);
    const name = String(formData.get("name") ?? "").trim();
    const email = String(formData.get("email") ?? "").trim();
    const messageBody = String(formData.get("message") ?? "").trim();

    if (name.length < 2 || !email || messageBody.length < 10) {
      setStatus("error");
      setMessage("Please provide your name, a valid email address, and a message of at least 10 characters.");
      return;
    }

    setStatus("sending");
    setMessage("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          message: messageBody,
          company: String(formData.get("company") ?? ""),
        }),
      });
      const result: { message?: string } = await response.json().catch(() => ({}));

      if (!response.ok) throw new Error(result.message || "Your message could not be sent. Please try again later.");

      form.reset();
      setStatus("success");
      setMessage(result.message || "Thanks — your message has been sent.");
    } catch (error) {
      setStatus("error");
      setMessage(error instanceof Error ? error.message : "Your message could not be sent. Please try again later.");
    }
  }

  return (
    <main className="site-shell collection-page">
      <SubpageHeader />
      <section className="collection-hero contact-hero" aria-labelledby="contact-title">
        <p className="eyebrow"><span /> Open to meaningful conversations</p>
        <h1 id="contact-title">Let&apos;s <em>connect.</em></h1>
        <p>For collaborations, project conversations, and thoughtful ideas—please reach out through one of the public channels below.</p>
      </section>
      <section className="contact-layout" aria-label="Contact details and form">
        <div className="contact-links">
          <a href="https://github.com/adityapathade1201-bit" target="_blank" rel="noreferrer">
            <Code2 size={19} aria-hidden="true" />
            <span>GitHub</span>
            <small>@adityapathade1201-bit</small>
          </a>
          <a href="https://www.linkedin.com/in/aditya-pathade/" target="_blank" rel="noreferrer">
            <Link2 size={19} aria-hidden="true" />
            <span>LinkedIn</span>
            <small>linkedin.com/in/aditya-pathade</small>
          </a>
          <a href="mailto:adityapathade1201@gmail.com">
            <Mail size={19} aria-hidden="true" />
            <span>Email</span>
            <small>adityapathade1201@gmail.com</small>
          </a>
          <a href="https://www.instagram.com/aditya_1201_p/" target="_blank" rel="noreferrer">
            <Camera size={19} aria-hidden="true" />
            <span>Instagram</span>
            <small>@aditya_1201_p</small>
          </a>
          <a href="tel:+918080595880" aria-label="Call +91 80805 95880">
            <Phone size={19} aria-hidden="true" />
            <span>Phone · Call now</span>
            <small>+91 80805 95880</small>
          </a>
        </div>
        <form className="contact-form" onSubmit={submitForm} noValidate>
          <label>Your name<input name="name" autoComplete="name" minLength={2} maxLength={100} required disabled={status === "sending"} /></label>
          <label>Email address<input name="email" type="email" autoComplete="email" maxLength={320} required disabled={status === "sending"} /></label>
          <label>Message<textarea name="message" rows={5} minLength={10} maxLength={5000} required disabled={status === "sending"} /></label>
          <label className="contact-honeypot" aria-hidden="true">Company<input name="company" tabIndex={-1} autoComplete="off" /></label>
          <button className="enter-button" type="submit" disabled={status === "sending"} aria-describedby="contact-form-status"><Send size={16} aria-hidden="true" /> {status === "sending" ? "Sending…" : "Send message"}</button>
          {status !== "idle" && <p className={`form-note form-note-${status}`} id="contact-form-status" role={status === "error" ? "alert" : "status"}>{message}</p>}
        </form>
      </section>
    </main>
  );
}
