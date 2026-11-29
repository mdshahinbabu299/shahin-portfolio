"use client";

import { useId, useState, type FormEvent } from "react";
import { site } from "@/data/site";
import { Section } from "@/components/section";
import {
  IconArrowRight,
  IconGithub,
  IconMail,
  IconTelegram,
  IconWhatsApp,
} from "@/components/icons";

const inputClass =
  "w-full rounded-sm border border-line bg-bg-elev/60 px-3.5 py-3 text-[14.5px] text-ink placeholder:text-faint transition-colors focus:border-brand/60 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand/40";

type ContactLink = {
  label: string;
  value: string;
  href: string;
  icon: typeof IconMail;
};

const contactLinks: ContactLink[] = [
  {
    label: "Email",
    value: site.email,
    href: `mailto:${site.email}`,
    icon: IconMail,
  },
  {
    label: "GitHub",
    value: "mdshahinbabu299",
    href: site.links.github,
    icon: IconGithub,
  },
  {
    label: "Telegram",
    value: "[YOUR_TELEGRAM_HANDLE]",
    href: site.links.telegram,
    icon: IconTelegram,
  },
  {
    label: "WhatsApp",
    value: "[YOUR_WHATSAPP_NUMBER]",
    href: site.links.whatsapp,
    icon: IconWhatsApp,
  },
];

function isPlaceholder(value: string) {
  return value.trim().startsWith("[");
}

export function Contact() {
  const formId = useId();
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState(false);
  const [sent, setSent] = useState<{ subject: string } | null>(null);

  /**
   * Static site: no server. The form composes a mailto: link with subject and body.
   * If no email client opens, the visible email address is shown as a fallback.
   */
  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(false);

    const trimmed = message.trim();
    if (trimmed.length < 10) {
      setError(true);
      return;
    }

    const subject = name.trim()
      ? `Project enquiry from ${name.trim()}`
      : "Project enquiry from your portfolio";

    const href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(
      `${trimmed}\n\n— ${name.trim() || "Sent from shahin portfolio"}`,
    )}`;

    // Guard against a placeholder address so we never open a broken mail client.
    if (!isPlaceholder(site.email)) {
      window.location.href = href;
    }
    setSent({ subject });
  }

  return (
    <Section
      id="contact"
      eyebrow="Contact"
      title="Got a backend that needs building — or fixing?"
      description="Freelance projects and full-time roles are both welcome. Tell me what you're building and I'll reply from Dhaka (UTC+6)."
    >
      <div className="grid gap-4 lg:grid-cols-[0.9fr_1.1fr] lg:gap-6">
        <div className="grid content-start gap-2.5">
          {contactLinks.map((link) => {
            const Icon = link.icon;
            const placeholder = isPlaceholder(link.href) || isPlaceholder(link.value);
            const content = (
              <>
                <span className="grid size-10 shrink-0 place-items-center rounded-sm border border-line bg-surface-strong text-brand">
                  <Icon size={17} aria-hidden="true" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block font-mono text-[11px] uppercase tracking-[0.14em] text-faint">
                    {link.label}
                  </span>
                  <span className={`block truncate text-[14px] ${placeholder ? "font-mono text-muted" : "font-medium text-ink"}`}>
                    {link.value}
                  </span>
                </span>
                {!placeholder && (
                  <IconArrowRight size={16} className="shrink-0 text-faint transition-transform group-hover:translate-x-0.5 group-hover:text-brand" aria-hidden="true" />
                )}
              </>
            );

            if (placeholder) {
              return (
                <div
                  key={link.label}
                  className="flex items-center gap-3 rounded-md border border-dashed border-line-strong px-3.5 py-3"
                  title="Placeholder — fill in src/data/site.ts"
                >
                  {content}
                </div>
              );
            }

            const external = link.href.startsWith("http");
            return (
              <a
                key={link.label}
                href={link.href}
                {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className="group flex items-center gap-3 rounded-md border border-line bg-surface px-3.5 py-3 transition-colors hover:border-brand/40"
              >
                {content}
              </a>
            );
          })}
        </div>

        <form
          onSubmit={onSubmit}
          noValidate
          aria-describedby={`${formId}-hint`}
          className="glass rounded-lg p-5 md:p-7"
        >
          <h3 className="text-[17px] font-semibold text-ink">Send a message</h3>
          <p id={`${formId}-hint`} className="mt-1 text-[13px] text-muted">
            Opens your mail app with the message ready to send. No data leaves this page.
          </p>

          <div className="mt-5 grid gap-4">
            <div>
              <label htmlFor={`${formId}-name`} className="mb-1.5 block text-[13px] font-medium text-ink">
                Your name
              </label>
              <input
                id={`${formId}-name`}
                name="name"
                type="text"
                autoComplete="name"
                value={name}
                onChange={(event) => setName(event.target.value)}
                className={inputClass}
                placeholder="Ada Lovelace"
              />
            </div>

            <div>
              <label htmlFor={`${formId}-message`} className="mb-1.5 block text-[13px] font-medium text-ink">
                What do you need? <span className="text-brand">*</span>
              </label>
              <textarea
                id={`${formId}-message`}
                name="message"
                required
                rows={5}
                minLength={10}
                value={message}
                onChange={(event) => {
                  setMessage(event.target.value);
                  if (error) setError(false);
                }}
                className={`${inputClass} min-h-32 resize-y`}
                placeholder="A REST API for a booking app, Go service for…"
                aria-invalid={error || undefined}
                aria-describedby={error ? `${formId}-error` : undefined}
              />
              {error ? (
                <p id={`${formId}-error`} role="alert" className="mt-2 text-[12.5px] text-red-400">
                  Please add a few words (at least 10 characters).
                </p>
              ) : null}
            </div>

            <button
              type="submit"
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-brand px-6 py-3.5 text-[15px] font-semibold text-brand-ink transition-transform duration-200 hover:-translate-y-0.5 active:translate-y-0"
            >
              Compose email
              <IconArrowRight size={18} className="transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
            </button>

            {sent ? (
              <p role="status" className="rounded-sm border border-brand/30 bg-brand/10 px-3.5 py-3 text-[13px] text-ink">
                {isPlaceholder(site.email) ? (
                  <>
                    Mail app not opened: the email address is still a placeholder. Set{" "}
                    <code className="font-mono text-brand">site.email</code> in{" "}
                    <code className="font-mono text-brand">src/data/site.ts</code>.
                  </>
                ) : (
                  <>Your mail app should be open with “{sent.subject}”. If not, email {site.email} directly.</>
                )}
              </p>
            ) : null}
          </div>
        </form>
      </div>
    </Section>
  );
}
