"use client";

import { useEffect, useState } from "react";
import { site } from "@/lib/site";
import { buttonSolid } from "./ui";

export function CopyEmail({ copy, copied }: { copy: string; copied: string }) {
  const [done, setDone] = useState(false);
  useEffect(() => {
    if (!done) return;
    const timer = setTimeout(() => setDone(false), 2000);
    return () => clearTimeout(timer);
  }, [done]);

  const onClick = async () => {
    try {
      await navigator.clipboard.writeText(site.email);
      setDone(true);
    } catch {
      location.href = `mailto:${site.email}`;
    }
  };

  return (
    <button type="button" onClick={onClick} className={buttonSolid}>
      <span aria-live="polite">{done ? copied : copy}</span>
    </button>
  );
}
