"use client"

import React, { useEffect, useRef, useState } from "react"
import { Michroma, Rock_Salt } from "next/font/google"
import { Facebook, Instagram, Github, Linkedin, Twitter, Heart } from "lucide-react"

const michroma = Michroma({ subsets: ["latin"], weight: "400", display: "swap" })
const rockSalt = Rock_Salt({ subsets: ["latin"], weight: "400", display: "swap" })

export default function MinimalFooter() {
  const ref = useRef<HTMLElement | null>(null)
  const [visible, setVisible] = useState(false)
  const [email, setEmail] = useState("")
  const [emailError, setEmailError] = useState<string | null>(null)
  const [submitting, setSubmitting] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    // Animate when entering viewport
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true)
            obs.disconnect()
          }
        })
      },
      { threshold: 0.2 }
    )

    obs.observe(el)
    return () => obs.disconnect()
  }, [])

  const socials = [
    { Icon: Facebook, href: "#", label: "Facebook" },
    { Icon: Instagram, href: "#", label: "Instagram" },
    { Icon: Github, href: "https://github.com/abir2afridi", label: "GitHub" },
    { Icon: Twitter, href: "https://x.com/Abir2Afridi?t=VWjKWZzki7sxfiBLi0LQIA&s=09", label: "X (Twitter)" },
    { Icon: Linkedin, href: "https://www.linkedin.com/in/Abir2Afridi", label: "LinkedIn" },
  ]

  function isValidEmail(value: string) {
    // Simple RFC2822-like check; lightweight and fast
    return /[^\s@]+@[^\s@]+\.[^\s@]+/.test(value)
  }

  async function handleSubscribe(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setEmailError(null)
    if (!isValidEmail(email)) {
      setEmailError("Please enter a valid email address.")
      return
    }
    try {
      setSubmitting(true)
      // No backend connected yet; simulate a quick, smooth success path
      await new Promise((r) => setTimeout(r, 600))
      setEmail("")
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <footer
      ref={ref}
      className={`${michroma.className} footer-root ${visible ? "enter" : ""}`}
      aria-label="Site footer"
    >
      <div className="container">
        <div className="row">
          <div className="stack">
          <a
            href="#home"
            className="brand"
            aria-label="Scroll to top: TheDevAbir | CodeCrafted"
          >
            <span className={`label ${rockSalt.className}`}>TheDevAbir | CodeCrafted</span>
            <span className="underline" aria-hidden="true" />
          </a>

          <p className="tagline" aria-label="Tagline">Words that move readers to yes.</p>

          <div className="socials" role="navigation" aria-label="Social links">
            {socials.map(({ Icon, href, label }) => (
              <a key={label} href={href} aria-label={label} target="_blank" rel="noopener noreferrer" className="social-btn">
                <Icon className="icon" aria-hidden="true" />
                <span className="sr-only">{label}</span>
              </a>
            ))}
          </div>
          </div>
          <div className="middle">
            <div className="contact" aria-label="Contact">
              <h4 className="right-title">Contact</h4>
              <a href="mailto:abir2afridi@gmail.com" className="mailto">abir2afridi@gmail.com</a>
              <div className="hours">
                <div>M–F 10AM–6PM GMT</div>
                <div>S/S NOT ONLINE</div>
              </div>
            </div>
          </div>

          <div className="right">
            <div className="newsletter" aria-label="Newsletter">
              <h4 className="right-title">Newsletter</h4>
              <p className="news-copy">If you like what you’re reading here and want to get a post in your inbox before it’s posted here, subscribe below.</p>
              <form className="subscribe-form" onSubmit={handleSubscribe} noValidate>
                <input
                  className="email-input"
                  id="newsletter-email"
                  type="email"
                  inputMode="email"
                  autoComplete="email"
                  placeholder="Email Address"
                  aria-label="Email address"
                  aria-invalid={!!emailError}
                  aria-describedby={emailError ? "newsletter-email-error" : undefined}
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value)
                    if (emailError) setEmailError(null)
                  }}
                />
                <button
                  type="submit"
                  className="subscribe-btn"
                  disabled={submitting}
                  aria-busy={submitting}
                >
                  {submitting ? "Subscribing…" : "Subscribe"}
                </button>
              </form>
              {emailError && (
                <p id="newsletter-email-error" className="news-copy" role="alert" aria-live="polite">
                  {emailError}
                </p>
              )}
            </div>

            {/* meta moved to full-width row below */}
          </div>
        </div>
        {/* Meta row aligned to the three columns (left/middle/right) */}
        <div className="meta-row" aria-label="Site meta">
          <div className="meta-left">
            <small className="copy">© 2025 Abir Hasan Siam. All rights reserved.</small>
          </div>
          <div className="meta-middle">
            <div className="built" aria-label="Built with">
              <span>{"Built with "}</span>
              <Heart className="heart" aria-hidden="true" fill="none" stroke="#ff0000" />
              <span>{" using Next.js & Tailwind CSS"}</span>
            </div>
          </div>
          <div className="meta-right">
            <div className="avail" aria-label="Availability">
              <span className="dot" aria-hidden="true" />
              <span>Available for new opportunities</span>
            </div>
          </div>
        </div>
      </div>
      <style jsx>{`
        .footer-root {
          position: sticky;
          top: 100vh; /* pins to bottom when content is short */
          background: transparent;
          padding: 24px 16px;
          will-change: opacity, transform;
          /* Avoid rendering off-screen content until needed */
          content-visibility: auto;
          contain-intrinsic-size: 300px 600px;
          opacity: 0;
          transform: translateY(8px);
          animation: none;
        }
        .footer-root.enter {
          animation: fadeSlideUp 600ms ease-out forwards;
        }
        .container {
          max-width: 1280px;
          margin: 0 auto;
          display: grid;
          place-items: start;
          min-height: 72px;
          text-align: left;
          padding-inline: 16px;
        }
        .row { display: grid; grid-template-columns: 1fr; gap: 16px; width: 100%; }
        @media (min-width: 768px) {
          .row { grid-template-columns: 1fr 1fr 1fr; column-gap: 24px; align-items: start; }
        }
        .stack { display: grid; gap: 6px; justify-items: start; width: 100%; max-width: 520px; }
        .middle { display: grid; gap: 8px; }
        .right { display: grid; gap: 10px; }
        @media (min-width: 768px) {
          .middle { justify-items: center; text-align: center; }
          /* Align the right column content to the page's right edge on larger screens */
          .right { justify-items: end; text-align: right; }
        }
        .right-title { font-size: 13px; font-weight: 600; color: rgba(209,213,219,0.95); letter-spacing: 0.3px; }
        .mailto { color: rgba(229,231,235,0.95); text-decoration: none; font-size: 14px; }
        .mailto:hover { text-decoration: underline; }
        .hours { color: rgba(156,163,175,0.9); font-size: 12px; line-height: 1.45; }
        .newsletter { max-width: 320px; }
        .news-copy { color: rgba(156,163,175,0.92); font-size: 12px; line-height: 1.5; }
        .subscribe-form { display: grid; grid-template-columns: 1fr auto; gap: 8px; margin-top: 8px; }
        .email-input {
          padding: 8px 12px;
          border-radius: 10px;
          border: 1px solid rgba(255,255,255,0.16);
          background: rgba(255,255,255,0.04);
          color: rgba(229,231,235,0.95);
          outline: none;
          min-width: 0;
        }
        .email-input::placeholder { color: rgba(229,231,235,0.55); }
        .email-input:focus { border-color: rgba(255,255,255,0.28); background: rgba(255,255,255,0.06); }
        .subscribe-btn {
          padding: 8px 14px;
          border-radius: 10px;
          border: 1px solid rgba(255,255,255,0.16);
          background: rgba(255,255,255,0.08);
          color: rgba(229,231,235,0.95);
          cursor: pointer;
          transition: transform 180ms ease, background 180ms ease, border-color 180ms ease;
          white-space: nowrap;
        }
        .subscribe-btn:hover { transform: translateY(-1px); background: rgba(255,255,255,0.14); border-color: rgba(255,255,255,0.24); }
        .brand {
          position: relative;
          display: inline-flex;
          align-items: center;
          justify-content: flex-start;
          gap: 8px;
          text-decoration: none;
          letter-spacing: 0.4px;
          transition: transform 240ms ease, opacity 240ms ease;
        }
        .brand:hover { transform: translateY(-1px); }
        .label {
          line-height: 1.1;
          font-size: clamp(16px, 3vw, 24px);
          letter-spacing: 0.2px;
          color: #000; /* brand text black for light mode */
          -webkit-text-fill-color: #000;
          user-select: none;
          white-space: nowrap; /* keep brand in a single line */
          word-break: keep-all;
        }
        .underline {
          content: "";
          position: absolute;
          left: 0;
          bottom: -6px;
          height: 2px;
          width: 0;
          transform: none;
          background: linear-gradient(90deg, #8b5cf6, #3b82f6);
          transition: width 280ms ease;
          border-radius: 2px;
        }
        .brand:hover .underline { width: 40px; }
        .tagline {
          font-size: clamp(12px, 2vw, 15px);
          max-width: 720px;
          background: linear-gradient(90deg, #8b5cf6, #3b82f6, #06b6d4, #8b5cf6);
          background-size: 200% 200%;
          -webkit-background-clip: text;
          background-clip: text;
          -webkit-text-fill-color: transparent;
          color: transparent;
          /* run gradient animation only when footer is in view */
          animation: none;
          margin-top: 0px;
          line-height: 1.45;
        }
        .footer-root.enter .tagline { animation: gradientShift 6s ease infinite; }
        .socials { display: flex; gap: 8px; margin-top: 6px; }
        .social-btn {
          width: 32px; height: 32px; display: inline-flex; align-items: center; justify-content: center;
          border-radius: 999px; border: 1px solid rgba(255,255,255,0.12);
          /* backdrop-filter blur is expensive; use simple translucent bg */
          background: rgba(255,255,255,0.06);
          transition: transform 200ms ease, background 200ms ease, border-color 200ms ease;
        }
        .social-btn:hover { transform: translateY(-2px) scale(1.06); background: rgba(255,255,255,0.12); border-color: rgba(255,255,255,0.22); }
        .icon { width: 16px; height: 16px; color: rgba(229, 231, 235, 0.9); }
        /* Meta row uses grid to align with columns */
        .meta-row {
          grid-column: 1 / -1;
          width: 100%;
          display: grid;
          grid-template-columns: 1fr;
          row-gap: 8px;
          justify-items: start;
          align-items: center;
          margin-top: 8px;
          max-width: 100%;
          min-width: 0;
        }
        @media (min-width: 768px) {
          .meta-row { grid-template-columns: 1fr 1fr 1fr; column-gap: 24px; }
          .meta-left { justify-self: start; text-align: left; }
          .meta-middle { justify-self: center; text-align: center; }
          /* match Newsletter column heading position (right-aligned) */
          .meta-right { justify-self: end; text-align: right; }
        }
        .copy {
          color: rgba(156, 163, 175, 0.85);
          font-size: 12px;
          letter-spacing: 0.2px;
          /* allow wrapping within the first phrase to avoid horizontal scroll */
          white-space: normal;
          overflow-wrap: anywhere;
          word-break: break-word;
          max-width: 100%;
        }
        .built {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          color: rgba(156, 163, 175, 0.9);
          font-size: 12px;
          white-space: nowrap; /* keep phrase together */
          max-width: 100%;
        }
        .heart { width: 14px; height: 14px; color: #ff0000; animation: none; }
        .footer-root.enter .heart { animation: pulseSoft 2s ease-in-out infinite; }
        .avail {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          color: rgba(156, 163, 175, 0.92);
          font-size: 12px;
          white-space: nowrap; /* keep phrase together */
          max-width: 100%;
        }
        .dot { width: 8px; height: 8px; background: #34d399; border-radius: 999px; box-shadow: 0 0 0 0 rgba(52, 211, 153, 0.6); animation: none; }
        .footer-root.enter .dot { animation: pingSoft 1.8s ease-out infinite; }
        /* No breakpoint overrides needed: remains centered and wraps between items */
        @keyframes pulseSoft {
          0%, 100% { transform: scale(1); filter: drop-shadow(0 0 0px rgba(255,0,0,0.0)); }
          50% { transform: scale(1.1); filter: drop-shadow(0 0 6px rgba(255,0,0,0.35)); }
        }
        @keyframes pingSoft {
          0% { box-shadow: 0 0 0 0 rgba(52, 211, 153, 0.6); }
          70% { box-shadow: 0 0 0 8px rgba(52, 211, 153, 0); }
          100% { box-shadow: 0 0 0 0 rgba(52, 211, 153, 0); }
        }
        @keyframes fadeSlideUp {
          from { opacity: 0; transform: translateY(8px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes gradientShift {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        @media (prefers-reduced-motion: reduce) {
          .footer-root { animation: none !important; opacity: 1; transform: none; }
          .brand, .underline, .social-btn { transition: none !important; }
          .label { animation: none !important; }
        }
        /* Dark mode visibility for brand label */
        @media (prefers-color-scheme: dark) {
          .label {
            color: rgba(229,231,235,0.98);
            -webkit-text-fill-color: rgba(229,231,235,0.98);
          }
        }
        /* Also support Tailwind's class-based dark mode */
        :global(html.dark) .footer-root .label {
          color: rgba(229,231,235,0.98) !important;
          -webkit-text-fill-color: rgba(229,231,235,0.98) !important;
        }
        /* Explicit light mode rule to keep it black */
        :global(html:not(.dark)) .footer-root .label {
          color: #000 !important;
          -webkit-text-fill-color: #000 !important;
        }
        /* a11y */
        .sr-only {
          position: absolute;
          width: 1px;
          height: 1px;
          padding: 0;
          margin: -1px;
          overflow: hidden;
          clip: rect(0, 0, 0, 0);
          white-space: nowrap;
          border: 0;
        }
      `}</style>
    </footer>
  )
}
