import { useState, useEffect, useCallback } from "react";

/**
 * Home hero lines, after "The growth team for" (Page Copy - Home v2 draft.md, 9 Nov 2026).
 * Short endings, each fits on one line at every screen size (measured with .audit/measure-hero.mjs), so the
 * headline is always exactly two lines and never leaves a gap. The heading always reads as a real sentence. Honest, no outcome claims (DESIGN.md 10.3).
 */
export const phrases = [
  "fashion brands.",
  "jewellery brands.",
  "factories.",
  "exporters.",
];

export function useTypewriter(typingSpeed = 60, deletingSpeed = 35, pauseDuration = 2000, enabled = true) {
  const [currentPhraseIndex, setCurrentPhraseIndex] = useState(0);
  const [displayText, setDisplayText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [showCursor, setShowCursor] = useState(true);

  // Blinking cursor
  useEffect(() => {
    if (!enabled) return;
    const cursorInterval = setInterval(() => {
      setShowCursor((prev) => !prev);
    }, 530);
    return () => clearInterval(cursorInterval);
  }, []);

  const currentPhrase = phrases[currentPhraseIndex];

  useEffect(() => {
    if (!enabled) return;
    let timeout: ReturnType<typeof setTimeout>;

    if (!isDeleting && displayText === currentPhrase) {
      // Pause at full text then start deleting
      timeout = setTimeout(() => setIsDeleting(true), pauseDuration);
    } else if (isDeleting && displayText === "") {
      // Move to next phrase
      setIsDeleting(false);
      setCurrentPhraseIndex((prev) => (prev + 1) % phrases.length);
    } else if (isDeleting) {
      timeout = setTimeout(() => {
        setDisplayText(currentPhrase.substring(0, displayText.length - 1));
      }, deletingSpeed);
    } else {
      timeout = setTimeout(() => {
        setDisplayText(currentPhrase.substring(0, displayText.length + 1));
      }, typingSpeed);
    }

    return () => clearTimeout(timeout);
  }, [displayText, isDeleting, currentPhrase, typingSpeed, deletingSpeed, pauseDuration, enabled]);

  // Reduced motion: show the first line, still and complete.
  if (!enabled) return { displayText: phrases[0], showCursor: false };
  return { displayText, showCursor };
}
