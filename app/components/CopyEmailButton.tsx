"use client";

import { useEffect, useRef, useState } from "react";

interface CopyEmailButtonProps {
  email: string;
  variant?: "hero" | "footer";
}

export function CopyEmailButton({ email, variant = "footer" }: CopyEmailButtonProps) {
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
      timerRef.current = window.setTimeout(() => {
        setCopied(false);
      }, 2200);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      className={variant === "hero" ? "btn btn-ghost" : "contact-pill contact-pill-primary"}
      aria-live="polite"
    >
      <span>{copied ? "Email copied" : variant === "hero" ? "Copy email" : email}</span>
      <span className="btn-icon" aria-hidden="true">
        {copied ? "✓" : "⧉"}
      </span>
    </button>
  );
}
