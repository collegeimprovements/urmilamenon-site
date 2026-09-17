/**
 * ClipSound — the sound control laid over a video clip.
 *
 * Covers the whole clip, so the clip itself is the control: a mouse hovering it
 * turns the sound on and leaving turns it off, while a tap (or click, or
 * Enter/Space) toggles it. A speaker badge in the corner shows which state it
 * is in. Render it last inside the clip's `relative` container so it sits above
 * any caption overlays. Coordination between clips lives in lib/clipSound.ts.
 */

import { useState, useSyncExternalStore, type RefObject } from "react";
import {
  canPlayClipSound,
  getAudibleClip,
  setAudibleClip,
  subscribeToClipSound,
} from "@/lib/clipSound";

export function SpeakerIcon({ muted }: { muted: boolean }) {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M11 5 6 9H3v6h3l5 4V5Z"
        fill="currentColor"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      {muted ? (
        <path d="m16 9 5 6m0-6-5 6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      ) : (
        <>
          <path d="M15.5 8.5a4.5 4.5 0 0 1 0 7" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M18.5 5.5a8.5 8.5 0 0 1 0 13" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </>
      )}
    </svg>
  );
}

export default function ClipSound({
  videoRef,
  label,
}: {
  videoRef: RefObject<HTMLVideoElement | null>;
  /** Names the clip for screen readers, e.g. "TEDx · Reel" */
  label: string;
}) {
  const audibleClip = useSyncExternalStore(subscribeToClipSound, getAudibleClip, () => null);
  const audible = audibleClip !== null && audibleClip === videoRef.current;
  // Mouse is over the clip but the browser won't allow sound until the visitor
  // clicks something — so ask for that click rather than hovering in silence.
  const [needsClick, setNeedsClick] = useState(false);

  return (
    <button
      type="button"
      aria-pressed={audible}
      aria-label={audible ? `Mute the ${label} clip` : `Turn on sound for the ${label} clip`}
      className="absolute inset-0"
      style={{ background: "transparent", border: "none", padding: 0, cursor: "pointer" }}
      // Hover is mouse-only: touchscreens fire pointerenter on every tap, and
      // there the click handler is the whole interaction.
      onPointerEnter={(e) => {
        if (e.pointerType !== "mouse") return;
        if (canPlayClipSound()) setAudibleClip(videoRef.current);
        else setNeedsClick(true);
      }}
      onPointerLeave={(e) => {
        if (e.pointerType !== "mouse") return;
        setNeedsClick(false);
        if (getAudibleClip() === videoRef.current) setAudibleClip(null);
      }}
      onClick={() => {
        setNeedsClick(false);
        setAudibleClip(audible ? null : videoRef.current);
      }}
    >
      <span
        className="absolute top-3 right-3 flex items-center justify-center gap-1.5 transition-colors duration-200"
        style={{
          minWidth: "2rem",
          height: "2rem",
          padding: needsClick ? "0 0.75rem 0 0.625rem" : 0,
          borderRadius: "999px",
          backgroundColor: audible ? "#CC0000" : "rgba(0,0,0,0.55)",
          color: "#FFFFFF",
          backdropFilter: "blur(2px)",
        }}
      >
        <SpeakerIcon muted={!audible} />
        {needsClick && (
          <span
            style={{
              fontFamily: "'Inter', sans-serif",
              fontWeight: 600,
              fontSize: "0.6875rem",
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              whiteSpace: "nowrap",
            }}
          >
            Click for sound
          </span>
        )}
      </span>
    </button>
  );
}
