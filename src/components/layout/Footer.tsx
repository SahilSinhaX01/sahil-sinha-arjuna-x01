"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUp } from "lucide-react";
import { profile } from "@/data/profile";
import ContactCards from "@/components/ui/contact-cards";

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="border-t border-[var(--border)] bg-[var(--surface)]/70 pt-16 pb-10 sm:pt-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-8 border-b border-[var(--border)] pb-14 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="mb-3 font-mono text-xs uppercase tracking-[0.2em] text-[var(--text-muted)]">
              Open to research &amp; engineering
            </p>
            <h2 className="text-4xl leading-[1.05] font-semibold tracking-tight text-[var(--text)] sm:text-5xl lg:text-6xl">
              Got an idea?{" "}
              <span className="font-serif italic font-normal accent-gradient-text">
                Let&apos;s build it.
              </span>
            </h2>
          </div>

          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            className="group inline-flex w-fit items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg)] px-5 py-3 text-sm font-medium text-[var(--text)] transition-colors hover:border-[var(--text)]"
          >
            <span>Back to top</span>
            <ArrowUp
              className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </button>
        </div>

        <div className="grid grid-cols-1 gap-8 py-10 sm:grid-cols-3">
          <div className="min-w-0">
            <Link
              href="/"
              className="inline-flex items-baseline gap-0.5 whitespace-nowrap text-xl font-semibold tracking-tight text-[var(--text)]"
            >
              <span>Sahil Sinha</span>
              <span className="accent-gradient-text font-serif text-2xl italic">
                .
              </span>
            </Link>
            <p className="mt-2 max-w-xs text-sm text-[var(--text-muted)]">
              Integrated M.Sc. student &amp; IIT Madras BS Data Science student.
            </p>
          </div>

          <div>
            <p className="mb-3 font-mono text-xs uppercase tracking-[0.18em] text-[var(--text-muted)]">
              Sitemap
            </p>
            <ul className="grid grid-cols-2 gap-2 text-sm text-[var(--text-muted)]">
              <li>
                <Link href="/#projects" className="hover:text-[var(--text)]">
                  Projects
                </Link>
              </li>
              <li>
                <Link href="/projects" className="hover:text-[var(--text)]">
                  All Projects
                </Link>
              </li>
              <li>
                <Link href="/#experience" className="hover:text-[var(--text)]">
                  Experience
                </Link>
              </li>
              <li>
                <Link href="/#skills" className="hover:text-[var(--text)]">
                  Skills
                </Link>
              </li>
              <li>
                <Link href="/#about" className="hover:text-[var(--text)]">
                  About
                </Link>
              </li>
              <li>
                <Link href="/#contact" className="hover:text-[var(--text)]">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div className="min-w-0">
            <p className="mb-3 font-mono text-xs uppercase tracking-[0.18em] text-[var(--text-muted)]">
              Connect
            </p>
            <ContactCards
              email={profile.socials.email}
              labels={{
                copy: "Copy email",
                copied: "Email copied!",
                contributions: "contributions in the last year",
              }}
              github={{
                username: "SahilSinhaX01",
                url: profile.socials.github,
                avatar: (
                  <Image
                    src={profile.avatarImage}
                    alt={profile.name}
                    width={40}
                    height={40}
                    className="size-10 shrink-0 rounded-full object-cover object-top"
                  />
                ),
              }}
              links={[
                {
                  label: "LinkedIn",
                  href: profile.socials.linkedin,
                  icon: (
                    <svg
                      viewBox="0 0 24 24"
                      className="size-6 fill-current"
                      aria-hidden="true"
                    >
                      <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9h4v12H3V9Zm7 0h3.8v1.7h.05c.53-.95 1.83-1.95 3.75-1.95 4 0 4.4 2.4 4.4 5.6V21h-4v-5.6c0-1.35-.03-3.1-1.9-3.1-1.9 0-2.2 1.45-2.2 2.99V21h-4V9Z" />
                    </svg>
                  ),
                  card: (
                    <div className="w-72 text-zinc-900 dark:text-zinc-100">
                      <div className="h-16 bg-gradient-to-br from-[#0A66C2] to-[#0A66C2]/30" />
                      <div className="flex flex-col gap-1 px-4 pt-2 pb-4">
                        <div className="-mt-11 mb-1 w-fit">
                          <Image
                            src={profile.avatarImage}
                            alt={profile.name}
                            width={56}
                            height={56}
                            className="size-14 rounded-full object-cover object-top ring-4 ring-white dark:ring-zinc-900"
                          />
                        </div>
                        <span className="font-medium">{profile.name}</span>
                        <span className="text-sm text-zinc-400">
                          Integrated M.Sc. · BS Data Science @ IIT Madras
                        </span>
                      </div>
                    </div>
                  ),
                },
              ]}
            />
            <p className="mt-2.5 truncate font-mono text-[11px] text-[var(--text-muted)]">
              {profile.socials.email}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[var(--border)] pt-6 text-xs text-[var(--text-muted)]">
          <p>© 2026 Sahil Sinha. All rights reserved.</p>
          <p className="font-mono">Built with Next.js · Tailwind · Framer Motion</p>
        </div>
      </div>
    </footer>
  );
}
