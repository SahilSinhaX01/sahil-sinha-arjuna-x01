"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  AlertCircle,
  ArrowDownRight,
  ArrowUpRight,
  Calendar,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  Mail,
  Send,
  Sparkles,
  X,
} from "lucide-react";
import { profile } from "@/data/profile";
import { FadeUp, SectionHeader } from "@/components/ui/MotionPrimitives";
import { MagneticWrapper } from "@/components/ui/MagneticButton";
import { GlowCard } from "@/components/ui/spotlight-card";

const QUICK_TOPICS = [
  {
    label: "Research Collaboration",
    prompt: "Hi Sahil, I'd like to discuss a potential research collaboration around ",
  },
  {
    label: "Quantum & TCS",
    prompt: "Hi Sahil, I reached out regarding quantum computing / theoretical computer science: ",
  },
  {
    label: "ML & Data Systems",
    prompt: "Hi Sahil, let's connect on an applied data science or ML engineering project: ",
  },
  {
    label: "General Inquiry",
    prompt: "Hi Sahil, ",
  },
];

const QUICK_CALL_TIMES = ["11:00", "15:00", "18:30", "20:00"];

export function ContactSection() {
  const prefersReduced = useReducedMotion();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [selectedTopic, setSelectedTopic] = useState<string | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [status, setStatus] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");
  const [feedback, setFeedback] = useState("");

  // Phone call request scheduler state
  const [showCallScheduler, setShowCallScheduler] = useState(false);
  const [callName, setCallName] = useState("");
  const [callEmail, setCallEmail] = useState("");
  const [callDate, setCallDate] = useState("");
  const [callTime, setCallTime] = useState("18:30");
  const [callPhone, setCallPhone] = useState("");
  const [callTopic, setCallTopic] = useState("");
  const [callStatus, setCallStatus] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");
  const [callFeedback, setCallFeedback] = useState("");

  useEffect(() => {
    const onPrefill = (event: Event) => {
      const custom = event as CustomEvent<string>;
      if (custom.detail) {
        setMessage(custom.detail);
        setStatus("idle");
        setFeedback("");
      }
    };
    window.addEventListener("sahil:prefill-contact", onPrefill);
    return () => window.removeEventListener("sahil:prefill-contact", onPrefill);
  }, []);

  const handleSelectTopic = (label: string, prompt: string) => {
    setSelectedTopic(label);
    setMessage((prev) => {
      const trimmed = prev.trim();
      if (!trimmed) return prompt;
      const isExistingStarter = QUICK_TOPICS.some(
        (t) => t.prompt.trim() === trimmed
      );
      return isExistingStarter ? prompt : prev;
    });
    const messageEl = document.getElementById("contact-message");
    messageEl?.focus();
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.socials.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      setCopiedEmail(false);
    }
  };

  const getContactEndpoint = () => {
    const configured = profile.formspreeEndpoint.trim();
    if (configured && !configured.includes("YOUR_FORMSPREE_ID")) {
      return { url: configured, isFormSubmit: false };
    }
    return {
      url: `https://formsubmit.co/ajax/${encodeURIComponent(profile.socials.email)}`,
      isFormSubmit: true,
    };
  };

  const postContactPayload = async (
    submissionType: "message" | "call_request",
    payload: Record<string, string>,
    subject: string,
    replyTo: string
  ): Promise<{ needsActivation: boolean }> => {
    let savedToSupabase = false;
    let emailDelivered = false;

    const apiController = new AbortController();
    const apiTimer = window.setTimeout(() => apiController.abort(), 5000);
    try {
      const apiRes = await fetch("/api/contact", {
        method: "POST",
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          type: submissionType,
          ...payload,
        }),
        signal: apiController.signal,
      });
      if (apiRes.ok) {
        const apiData = (await apiRes.json().catch(() => ({}))) as {
          savedToSupabase?: boolean;
          emailDelivered?: boolean;
        };
        savedToSupabase = Boolean(apiData.savedToSupabase);
        emailDelivered = Boolean(apiData.emailDelivered);
      }
    } catch {
      // Fall back to direct form forwarding if API route is unavailable.
    } finally {
      window.clearTimeout(apiTimer);
    }

    if (emailDelivered) {
      return { needsActivation: false };
    }

    const { url, isFormSubmit } = getContactEndpoint();
    const body = isFormSubmit
      ? {
          ...payload,
          _subject: subject,
          _replyto: replyTo,
          _template: "table",
          _captcha: "false",
        }
      : payload;

    // Once saved in Supabase, forward email in the background so the UI responds immediately.
    if (savedToSupabase) {
      void fetch(url, {
        method: "POST",
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
        },
        body: JSON.stringify(body),
        keepalive: true,
      }).catch(() => {
        // Submission is already safely stored in Supabase.
      });
      return { needsActivation: false };
    }

    const fallbackController = new AbortController();
    const fallbackTimer = window.setTimeout(() => fallbackController.abort(), 6000);
    try {
      const res = await fetch(url, {
        method: "POST",
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
        },
        body: JSON.stringify(body),
        signal: fallbackController.signal,
      });

      if (!res.ok) {
        throw new Error(`Submission failed with status ${res.status}`);
      }

      if (isFormSubmit) {
        const data = (await res.json().catch(() => ({}))) as {
          success?: boolean | string;
          message?: string;
        };
        const ok = data.success === true || data.success === "true";
        if (!ok) {
          const msg = (data.message ?? "").toLowerCase();
          if (msg.includes("activat")) {
            return { needsActivation: true };
          }
          throw new Error(data.message || "FormSubmit rejected submission");
        }
      }

      return { needsActivation: false };
    } finally {
      window.clearTimeout(fallbackTimer);
    }
  };

  const buildMessageMailtoHref = () => {
    const subject = encodeURIComponent(
      `Portfolio inquiry${name.trim() ? ` from ${name.trim()}` : ""}`
    );
    const bodyLines = [
      name.trim() ? `Name: ${name.trim()}` : null,
      email.trim() ? `Email: ${email.trim()}` : null,
      "",
      message.trim(),
    ].filter((line): line is string => line !== null);

    return `mailto:${profile.socials.email}?subject=${subject}&body=${encodeURIComponent(
      bodyLines.join("\n")
    )}`;
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFeedback("");

    if (!name.trim() || !email.trim() || !message.trim()) {
      setStatus("error");
      setFeedback("Please fill in your name, email, and message.");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) {
      setStatus("error");
      setFeedback("Please enter a valid email address.");
      return;
    }

    try {
      setStatus("submitting");
      const result = await postContactPayload(
        "message",
        {
          name: name.trim(),
          email: email.trim(),
          message: message.trim(),
        },
        `Portfolio message from ${name.trim()}`,
        email.trim()
      );

      setStatus("success");
      setFeedback(
        result.needsActivation
          ? `One-time verification sent to ${profile.socials.email}. Open that email and click Activate Form so this domain delivers straight to your inbox.`
          : "Message sent! Thank you for reaching out—I will reply soon."
      );
      setName("");
      setEmail("");
      setMessage("");
      setSelectedTopic(null);
    } catch {
      setStatus("error");
      setFeedback(
        "Could not send right now. Please try again or use your email app directly."
      );
    }
  };

  const buildCallMailtoHref = () => {
    const subject = encodeURIComponent(
      `Call request${callTopic.trim() ? `: ${callTopic.trim()}` : ""}${
        callName.trim() ? ` from ${callName.trim()}` : ""
      }`
    );
    const lines = [
      `Hi Sahil,`,
      ``,
      `I'd like to schedule a call.`,
      callName.trim() ? `Name: ${callName.trim()}` : null,
      callEmail.trim() ? `Reply email: ${callEmail.trim()}` : null,
      callDate ? `Preferred date: ${callDate}` : null,
      callTime ? `Time (IST): ${callTime}` : null,
      callPhone.trim() ? `Phone / WhatsApp: ${callPhone.trim()}` : null,
      callTopic.trim() ? `Call topic: ${callTopic.trim()}` : null,
    ].filter((line): line is string => line !== null);

    return `mailto:${profile.socials.email}?subject=${subject}&body=${encodeURIComponent(
      lines.join("\n")
    )}`;
  };

  const handleCallRequestSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setCallFeedback("");

    if (!callName.trim() || !callEmail.trim()) {
      setCallStatus("error");
      setCallFeedback("Please enter your name and reply email.");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(callEmail.trim())) {
      setCallStatus("error");
      setCallFeedback("Please enter a valid email address.");
      return;
    }

    try {
      setCallStatus("submitting");
      const result = await postContactPayload(
        "call_request",
        {
          name: callName.trim(),
          email: callEmail.trim(),
          preferredDate: callDate || "Flexible",
          preferredTimeIST: callTime,
          phoneOrWhatsApp: callPhone.trim() || "Not provided",
          topic: callTopic.trim() || "General discussion",
        },
        `Call request from ${callName.trim()} (${callTime} IST)`,
        callEmail.trim()
      );

      setCallStatus("success");
      setCallFeedback(
        result.needsActivation
          ? `One-time verification sent to ${profile.socials.email}. Click Activate Form in that email to enable instant inbox delivery.`
          : `Call request sent for ${callDate || "your chosen date"} at ${callTime} IST.`
      );
      setCallName("");
      setCallEmail("");
      setCallDate("");
      setCallPhone("");
      setCallTopic("");
    } catch {
      setCallStatus("error");
      setCallFeedback(
        "Could not send right now. Try the Email App button on the right or email directly."
      );
    }
  };

  return (
    <section
      id="contact"
      className="relative mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-28 lg:px-8"
    >
      <SectionHeader
        eyebrow="Contact"
        title="Let's start a"
        accentWord="conversation"
        description="Open to research collaborations, student engineering projects, and technical discussions."
      />

      <div className="grid grid-cols-1 items-stretch gap-4 sm:gap-6 lg:grid-cols-12">
        {/* Left: Prominent Contact Form Card */}
        <FadeUp className="lg:col-span-7">
          <GlowCard
            customSize
            subtle
            glowColor="orange"
            className="h-full rounded-[26px] shadow-[0_24px_64px_-24px_rgba(0,0,0,0.9)]"
          >
            <form
              id="contact-form"
              onSubmit={handleSubmit}
              noValidate
              className="relative flex h-full flex-col justify-between overflow-hidden rounded-[24px] p-4 sm:p-8"
            >
              {/* Subtle top hairline shimmer */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-[#ff6a1a]/38 to-transparent"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-24 -left-24 h-52 w-52 rounded-full bg-[#ff6a1a]/[0.04] blur-3xl"
              />

              <div className="relative z-10">
                {/* Header status + Quick topic pills */}
                <div className="mb-4 flex flex-wrap items-center justify-between gap-2.5 border-b border-white/10 pb-4 sm:mb-6 sm:gap-3 sm:pb-5">
                  <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/35 bg-emerald-500/12 px-3.5 py-1.5 shadow-[0_0_24px_-8px_rgba(16,185,129,0.45)]">
                    <span className="relative flex h-2 w-2">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                      <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                    </span>
                    <span className="font-mono text-[11px] font-medium text-emerald-200">
                      Open for collaborations · IST
                    </span>
                  </div>

                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#ff6a1a]/30 bg-[#ff6a1a]/10 px-3 py-1 font-mono text-[11px] font-medium text-[#ffb27a]">
                    <Sparkles className="h-3 w-3 text-[#ff6a1a]" aria-hidden="true" />
                    Direct Message
                  </span>
                </div>

                <div className="mb-5">
                  <p className="mb-2.5 font-mono text-[11px] uppercase tracking-[0.16em] text-white/70">
                    Topic starter
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {QUICK_TOPICS.map((topic) => {
                      const active = selectedTopic === topic.label;
                      return (
                        <button
                          key={topic.label}
                          type="button"
                          onClick={() => handleSelectTopic(topic.label, topic.prompt)}
                          className={`cursor-pointer rounded-full border px-3.5 py-1.5 text-xs font-medium transition-all ${
                            active
                              ? "border-[#ff6a1a]/75 bg-[#ff6a1a]/18 text-white shadow-[0_0_22px_-6px_rgba(255,106,26,0.55)]"
                              : "border-white/15 bg-white/[0.04] text-white/80 hover:border-[#ff6a1a]/45 hover:bg-white/[0.08] hover:text-white"
                          }`}
                        >
                          {topic.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="mb-2 block font-mono text-[11px] uppercase tracking-[0.16em] text-white/75"
                    >
                      Name
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your name"
                      className="w-full rounded-xl border border-white/15 bg-[#090a0e]/90 px-4 py-3 text-sm text-white placeholder:text-white/40 transition-all hover:border-white/25 focus:border-[#ff6a1a] focus:bg-[#050608] focus:ring-2 focus:ring-[#ff6a1a]/25 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="mb-2 block font-mono text-[11px] uppercase tracking-[0.16em] text-white/75"
                    >
                      Email
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@domain.com"
                      className="w-full rounded-xl border border-white/15 bg-[#090a0e]/90 px-4 py-3 text-sm text-white placeholder:text-white/40 transition-all hover:border-white/25 focus:border-[#ff6a1a] focus:bg-[#050608] focus:ring-2 focus:ring-[#ff6a1a]/25 focus:outline-none"
                    />
                  </div>
                </div>

                <div className="mt-4">
                  <label
                    htmlFor="contact-message"
                    className="mb-2 block font-mono text-[11px] uppercase tracking-[0.16em] text-white/75"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share a research topic, project idea, or opportunity..."
                    className="min-h-[84px] w-full resize-y rounded-xl border border-white/15 bg-[#090a0e]/90 px-4 py-2.5 text-sm text-white placeholder:text-white/40 transition-all hover:border-white/25 focus:border-[#ff6a1a] focus:bg-[#050608] focus:ring-2 focus:ring-[#ff6a1a]/25 focus:outline-none sm:min-h-[108px] sm:py-3"
                  />
                </div>

                {status === "success" ? (
                  <div
                    role="status"
                    className="mt-4 flex items-start gap-2.5 rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-3.5 text-sm text-emerald-300"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{feedback}</span>
                  </div>
                ) : null}

                {status === "error" ? (
                  <div
                    role="alert"
                    className="mt-4 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-rose-500/30 bg-rose-500/10 p-3.5 text-sm text-rose-300"
                  >
                    <div className="flex items-start gap-2.5">
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>{feedback}</span>
                    </div>
                    <a
                      href={buildMessageMailtoHref()}
                      className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-rose-400/35 bg-rose-500/15 px-3 py-1 text-xs font-medium text-rose-100 hover:bg-rose-500/25"
                    >
                      <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Email App</span>
                    </a>
                  </div>
                ) : null}
              </div>

              <div className="relative z-10 mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4 sm:mt-6 sm:gap-4 sm:pt-5">
                <MagneticWrapper>
                  <button
                    type="submit"
                    disabled={status === "submitting"}
                    className="accent-gradient group inline-flex cursor-pointer items-center gap-2.5 rounded-full px-7 py-3.5 text-sm font-semibold text-white shadow-[0_14px_40px_-8px_rgba(255,106,26,0.65)] transition-all hover:scale-[1.02] hover:shadow-[0_18px_46px_-6px_rgba(255,61,127,0.7)] disabled:opacity-60"
                  >
                    <span>
                      {status === "submitting" ? "Sending..." : "Send message"}
                    </span>
                    <Send
                      className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </button>
                </MagneticWrapper>

                <span className="font-mono text-[11px] text-white/60">
                  Typically responds within 24h
                </span>
              </div>
            </form>
          </GlowCard>
        </FadeUp>

        {/* Right: Enhanced Direct Channels Card */}
        <FadeUp delay={0.08} className="lg:col-span-5">
          <div className="relative flex h-full flex-col justify-between overflow-hidden rounded-[26px] border border-white/10 bg-gradient-to-b from-[#121318] via-[#0b0b0f] to-[#070709] p-4 shadow-[0_28px_80px_-28px_rgba(0,0,0,0.9)] sm:p-8">
            {/* Subtle top hairline shimmer & ambient corner aura */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-[#ff2a85]/50 to-transparent"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-24 -bottom-24 h-56 w-56 rounded-full bg-[#ff2a85]/[0.08] blur-3xl"
            />

            <div className="relative z-10">
              <AnimatePresence mode="wait" initial={false}>
                {!showCallScheduler ? (
                  <motion.div
                    key="direct-channels-view"
                    initial={
                      prefersReduced
                        ? { opacity: 1 }
                        : { opacity: 0, y: 6 }
                    }
                    animate={{ opacity: 1, y: 0 }}
                    exit={
                      prefersReduced
                        ? { opacity: 0 }
                        : { opacity: 0, y: -6 }
                    }
                    transition={{
                      duration: prefersReduced ? 0 : 0.2,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#ff6a1a]">
                          Direct Channels
                        </p>
                        <h3 className="mt-2 text-xl font-semibold tracking-tight text-white">
                          Connect with me directly
                        </h3>
                      </div>

                      <button
                        type="button"
                        onClick={handleCopyEmail}
                        className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-white/12 bg-white/[0.04] px-3 py-1.5 font-mono text-[11px] text-white/75 transition-all hover:border-white/25 hover:bg-white/[0.08] hover:text-white"
                      >
                        {copiedEmail ? (
                          <>
                            <Check className="h-3 w-3 text-emerald-400" aria-hidden="true" />
                            <span className="text-emerald-300">Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3 w-3" aria-hidden="true" />
                            <span>Copy email</span>
                          </>
                        )}
                      </button>
                    </div>

                    <p className="mt-2 text-sm leading-relaxed text-white/60">
                      Reach out via LinkedIn, GitHub, email, or phone for research collaborations and engineering discussions.
                    </p>

                    <div className="mt-4 space-y-2.5 sm:mt-6 sm:space-y-3">
                      <a
                        href={profile.socials.linkedin}
                        target="_blank"
                        rel="noreferrer"
                        className="group flex items-center justify-between gap-3 rounded-2xl border border-white/10 bg-black/50 p-3 transition-all hover:-translate-y-0.5 hover:border-[#0a66c2]/55 hover:bg-white/[0.04] sm:p-3.5"
                      >
                        <div className="flex min-w-0 items-center gap-3.5">
                          <Image
                            src="/images/channels/linkedin.png"
                            alt="LinkedIn"
                            width={36}
                            height={36}
                            className="h-9 w-9 shrink-0 object-contain transition-transform duration-200 group-hover:scale-105"
                          />
                          <div className="min-w-0">
                            <p className="text-sm font-semibold text-white">LinkedIn</p>
                            <p className="truncate font-mono text-[11px] text-white/50">
                              /in/sahil-sinha-arjuna-x01
                            </p>
                          </div>
                        </div>
                        <ArrowUpRight
                          className="h-4 w-4 shrink-0 text-white/35 transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white"
                          aria-hidden="true"
                        />
                      </a>

                      <a
                        href={profile.socials.github}
                        target="_blank"
                        rel="noreferrer"
                        className="group flex items-center justify-between gap-3 rounded-2xl border border-white/10 bg-black/50 p-3 transition-all hover:-translate-y-0.5 hover:border-white/35 hover:bg-white/[0.04] sm:p-3.5"
                      >
                        <div className="flex min-w-0 items-center gap-3.5">
                          <Image
                            src="/images/channels/github.png"
                            alt="GitHub"
                            width={36}
                            height={36}
                            className="h-9 w-9 shrink-0 object-contain invert transition-transform duration-200 group-hover:scale-105"
                          />
                          <div className="min-w-0">
                            <p className="text-sm font-semibold text-white">GitHub</p>
                            <p className="truncate font-mono text-[11px] text-white/50">
                              @SahilSinhaX01
                            </p>
                          </div>
                        </div>
                        <ArrowUpRight
                          className="h-4 w-4 shrink-0 text-white/35 transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white"
                          aria-hidden="true"
                        />
                      </a>

                      <a
                        href={`mailto:${profile.socials.email}`}
                        className="group flex items-center justify-between gap-3 rounded-2xl border border-white/10 bg-black/50 p-3 transition-all hover:-translate-y-0.5 hover:border-[#ff6a1a]/50 hover:bg-white/[0.04] sm:p-3.5"
                      >
                        <div className="flex min-w-0 items-center gap-3.5">
                          <Image
                            src="/images/channels/email.png"
                            alt="Email"
                            width={36}
                            height={36}
                            className="h-9 w-9 shrink-0 object-contain transition-transform duration-200 group-hover:scale-105"
                          />
                          <div className="min-w-0">
                            <p className="text-sm font-semibold text-white">Email</p>
                            <p className="truncate font-mono text-[11px] text-white/50">
                              {profile.socials.email}
                            </p>
                          </div>
                        </div>
                        <ArrowUpRight
                          className="h-4 w-4 shrink-0 text-white/35 transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white"
                          aria-hidden="true"
                        />
                      </a>

                      <button
                        type="button"
                        onClick={() => {
                          setShowCallScheduler(true);
                          setCallFeedback("");
                          setCallStatus("idle");
                        }}
                        aria-expanded={false}
                        aria-controls="direct-call-scheduler"
                        className="group flex w-full cursor-pointer items-center justify-between gap-3 rounded-2xl border border-white/10 bg-black/50 p-3 text-left transition-all hover:-translate-y-0.5 hover:border-emerald-500/45 hover:bg-white/[0.04] sm:p-3.5"
                      >
                        <div className="flex min-w-0 items-center gap-3.5">
                          <Image
                            src="/images/channels/phone.png"
                            alt="Phone"
                            width={36}
                            height={36}
                            className="h-9 w-9 shrink-0 object-contain transition-transform duration-200 group-hover:scale-105"
                          />
                          <div className="min-w-0">
                            <p className="text-sm font-semibold text-white">Phone</p>
                          </div>
                        </div>

                        <span className="inline-flex shrink-0 items-center gap-1.5 font-mono text-[11px] text-white/60 transition-colors group-hover:text-white">
                          <span>Schedule a call</span>
                          <ArrowUpRight
                            className="h-3.5 w-3.5 text-white/40 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white"
                            aria-hidden="true"
                          />
                        </span>
                      </button>
                    </div>
                  </motion.div>
                ) : (
                  <motion.div
                    id="direct-call-scheduler"
                    key="direct-call-scheduler-view"
                    initial={
                      prefersReduced
                        ? { opacity: 1 }
                        : { opacity: 0, y: 8 }
                    }
                    animate={{ opacity: 1, y: 0 }}
                    exit={
                      prefersReduced
                        ? { opacity: 0 }
                        : { opacity: 0, y: -6 }
                    }
                    transition={{
                      duration: prefersReduced ? 0 : 0.22,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="space-y-4"
                  >
                    <button
                      type="button"
                      onClick={() => {
                        setShowCallScheduler(false);
                        setCallFeedback("");
                        setCallStatus("idle");
                      }}
                      aria-expanded={true}
                      aria-controls="direct-call-scheduler"
                      className="group flex w-full cursor-pointer items-center justify-between gap-3 rounded-2xl border border-[#ff3d7f]/55 bg-[#ff3d7f]/[0.06] p-3.5 text-left shadow-[0_0_24px_-10px_rgba(255,61,127,0.45)] transition-all hover:border-[#ff3d7f]/75"
                    >
                      <div className="flex min-w-0 items-center gap-3.5">
                        <Image
                          src="/images/channels/phone.png"
                          alt="Phone"
                          width={36}
                          height={36}
                          className="h-9 w-9 shrink-0 object-contain"
                        />
                        <div className="min-w-0">
                          <p className="text-sm font-semibold text-white">Phone</p>
                        </div>
                      </div>

                      <span className="inline-flex shrink-0 items-center gap-1.5 font-mono text-[11px] text-white/80 transition-colors group-hover:text-white">
                        <span>Hide call scheduler</span>
                        <ArrowDownRight
                          className="h-3.5 w-3.5 text-[#ff3d7f]"
                          aria-hidden="true"
                        />
                      </span>
                    </button>

                    <form
                      onSubmit={handleCallRequestSubmit}
                      noValidate
                      className="rounded-2xl border border-white/12 bg-black/70 p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] sm:p-5"
                    >
                        <div className="mb-3.5 flex items-center justify-between gap-2">
                          <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#ff4d6d]">
                            Schedule a call request
                          </span>
                          <button
                            type="button"
                            onClick={() => setShowCallScheduler(false)}
                            aria-label="Close call scheduler"
                            className="inline-flex h-6 w-6 cursor-pointer items-center justify-center rounded-md text-white/50 transition-colors hover:bg-white/10 hover:text-white"
                          >
                            <X className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                        </div>

                        <div className="grid grid-cols-1 items-end gap-2.5 sm:grid-cols-2">
                          <div>
                            <label
                              htmlFor="call-name"
                              className="mb-1 block font-mono text-[10px] uppercase tracking-[0.14em] text-white/50"
                            >
                              Your name
                            </label>
                            <input
                              id="call-name"
                              name="callName"
                              type="text"
                              required
                              value={callName}
                              onChange={(e) => setCallName(e.target.value)}
                              placeholder="Name"
                              className="w-full rounded-xl border border-white/10 bg-[#0b0c10] px-3 py-2 text-xs text-white placeholder:text-white/30 transition-all hover:border-white/20 focus:border-[#ff5e1a] focus:outline-none"
                            />
                          </div>

                          <div>
                            <label
                              htmlFor="call-email"
                              className="mb-1 block whitespace-nowrap font-mono text-[10px] uppercase tracking-[0.14em] text-white/50"
                            >
                              Your email (reply)
                            </label>
                            <input
                              id="call-email"
                              name="callEmail"
                              type="email"
                              required
                              value={callEmail}
                              onChange={(e) => setCallEmail(e.target.value)}
                              placeholder="you@example.com"
                              className="w-full rounded-xl border border-white/10 bg-[#0b0c10] px-3 py-2 text-xs text-white placeholder:text-white/30 transition-all hover:border-white/20 focus:border-[#ff5e1a] focus:outline-none"
                            />
                          </div>

                          <div>
                            <label
                              htmlFor="call-date"
                              className="mb-1 flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-white/50"
                            >
                              <Calendar
                                className="h-3 w-3 text-[#ff4d6d]"
                                aria-hidden="true"
                              />
                              <span>Preferred date</span>
                            </label>
                            <input
                              id="call-date"
                              name="callDate"
                              type="date"
                              value={callDate}
                              onChange={(e) => setCallDate(e.target.value)}
                              className="w-full rounded-xl border border-white/10 bg-[#0b0c10] px-3 py-2 text-xs text-white [color-scheme:dark] transition-all hover:border-white/20 focus:border-[#ff5e1a] focus:outline-none"
                            />
                          </div>

                          <div>
                            <label
                              htmlFor="call-time"
                              className="mb-1 flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-white/50"
                            >
                              <Clock
                                className="h-3 w-3 text-[#ff4d6d]"
                                aria-hidden="true"
                              />
                              <span>Time (IST)</span>
                            </label>
                            <input
                              id="call-time"
                              name="callTime"
                              type="time"
                              value={callTime}
                              onChange={(e) => setCallTime(e.target.value)}
                              className="w-full rounded-xl border border-white/10 bg-[#0b0c10] px-3 py-2 text-xs text-white [color-scheme:dark] transition-all hover:border-white/20 focus:border-[#ff5e1a] focus:outline-none"
                            />
                          </div>
                        </div>

                        <div className="mt-3 flex flex-wrap items-center gap-1.5">
                          <span className="mr-1 font-mono text-[10px] text-white/50">
                            Quick IST:
                          </span>
                          {QUICK_CALL_TIMES.map((slot) => {
                            const active = callTime === slot;
                            return (
                              <button
                                key={slot}
                                type="button"
                                onClick={() => setCallTime(slot)}
                                className={`cursor-pointer rounded-full border px-2.5 py-0.5 font-mono text-[10px] transition-all ${
                                  active
                                    ? "border-[#ff3d7f]/75 bg-[#ff3d7f]/15 text-white shadow-[0_0_14px_-4px_rgba(255,61,127,0.65)]"
                                    : "border-white/10 bg-white/[0.03] text-white/60 hover:border-white/25 hover:text-white"
                                }`}
                              >
                                {slot}
                              </button>
                            );
                          })}
                        </div>

                        <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                          <input
                            id="call-phone"
                            name="callPhone"
                            type="text"
                            aria-label="Your phone or WhatsApp (optional)"
                            value={callPhone}
                            onChange={(e) => setCallPhone(e.target.value)}
                            placeholder="Your phone / WhatsApp (optional)"
                            className="w-full rounded-xl border border-white/10 bg-[#0b0c10] px-3 py-2 text-xs text-white placeholder:text-white/30 transition-all hover:border-white/20 focus:border-[#ff5e1a] focus:outline-none"
                          />
                          <input
                            id="call-topic"
                            name="callTopic"
                            type="text"
                            aria-label="Call topic (optional)"
                            value={callTopic}
                            onChange={(e) => setCallTopic(e.target.value)}
                            placeholder="Call topic (optional)"
                            className="w-full rounded-xl border border-white/10 bg-[#0b0c10] px-3 py-2 text-xs text-white placeholder:text-white/30 transition-all hover:border-white/20 focus:border-[#ff5e1a] focus:outline-none"
                          />
                        </div>

                        {callStatus === "success" ? (
                          <div
                            role="status"
                            className="mt-3 flex items-start gap-2 rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-2.5 text-xs text-emerald-300"
                          >
                            <CheckCircle2
                              className="mt-0.5 h-3.5 w-3.5 shrink-0"
                              aria-hidden="true"
                            />
                            <span>{callFeedback}</span>
                          </div>
                        ) : null}

                        {callStatus === "error" ? (
                          <div
                            role="alert"
                            className="mt-3 flex items-start gap-2 rounded-xl border border-rose-500/30 bg-rose-500/10 p-2.5 text-xs text-rose-300"
                          >
                            <AlertCircle
                              className="mt-0.5 h-3.5 w-3.5 shrink-0"
                              aria-hidden="true"
                            />
                            <span>{callFeedback}</span>
                          </div>
                        ) : null}

                        <div className="mt-3.5 flex flex-wrap items-center gap-2.5">
                          <button
                            type="submit"
                            disabled={callStatus === "submitting"}
                            className="accent-gradient group inline-flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-full px-4 py-2.5 text-xs font-semibold text-white shadow-[0_10px_28px_-8px_rgba(255,106,26,0.55)] transition-all hover:scale-[1.01] disabled:opacity-60"
                          >
                            <span>
                              {callStatus === "submitting"
                                ? "Sending..."
                                : "Send call request"}
                            </span>
                            <Send
                              className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                              aria-hidden="true"
                            />
                          </button>

                          <a
                            href={buildCallMailtoHref()}
                            className="inline-flex items-center justify-center gap-1.5 rounded-full border border-white/12 bg-white/[0.04] px-3.5 py-2.5 text-xs font-medium text-white/85 transition-colors hover:border-white/25 hover:bg-white/[0.08] hover:text-white"
                          >
                            <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Email App</span>
                          </a>
                        </div>
                      </form>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <div className="relative z-10 mt-6 flex items-center justify-between gap-2 border-t border-white/[0.07] pt-5 font-mono text-[11px] text-white/45">
              <span>India · Remote Collaborations</span>
              <span className="text-white/65">Sahil Sinha</span>
            </div>
          </div>
        </FadeUp>
      </div>
    </section>
  );
}
