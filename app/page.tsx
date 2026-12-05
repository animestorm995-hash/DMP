"use client";

import { useMemo, useState } from "react";

const tones = ["Warm", "Casual", "Professional", "Brief"] as const;
type Tone = (typeof tones)[number];

function extractName(profile: string) {
  const match = profile.match(/(?:name|i'm|im)\s*(?:is)?\s*[:-]?\s*([A-Za-z][A-Za-z-' ]{1,30})/i);
  return match?.[1]?.trim().split(/\n|[,.]/)[0] || "";
}

function makeDraft(incoming: string, tone: Tone, profile: string) {
  const clean = incoming.trim().replace(/\s+/g, " ");
  const name = extractName(profile);
  const greeting = name ? `Hi, it's ${name}. ` : "Hi! ";

  if (/sorry|late|busy|missed/i.test(clean)) {
    const replies: Record<Tone, string> = {
      Warm: `${greeting}No worries at all—thanks for letting me know. I understand, and I hope the rest of your day goes smoothly!`,
      Casual: `${greeting}No worries 😊—thanks for the update!`,
      Professional: `${greeting}Thank you for informing me. Please don't worry about it; we can connect at a more convenient time.`,
      Brief: "No worries—thank you for letting me know!",
    };
    return replies[tone];
  }

  if (/meeting|call|tomorrow|today|weekend/i.test(clean)) {
    const replies: Record<Tone, string> = {
      Warm: `${greeting}That could work for me. I'd be happy to make some time—what time would suit you best?`,
      Casual: `${greeting}Yeah, that works! What time works best for you?`,
      Professional: `${greeting}That is possible for me. Could you please share a preferred time?`,
      Brief: "That works—what time suits you?",
    };
    return replies[tone];
  }

  if (/thank|appreciate/i.test(clean)) {
    const replies: Record<Tone, string> = {
      Warm: `${greeting}You're very welcome! I'm glad I could help.`,
      Casual: `${greeting}Anytime! Glad to help 😊`,
      Professional: `${greeting}You're most welcome. I'm pleased to have been of assistance.`,
      Brief: "You're welcome!",
    };
    return replies[tone];
  }

  const replies: Record<Tone, string> = {
    Warm: `${greeting}Thanks for reaching out. I'm with you on this—could you tell me a little more so I can help?`,
    Casual: `${greeting}Thanks for the message! Could you give me a little more detail?`,
    Professional: `${greeting}Thank you for reaching out. Could you please provide a little more context?`,
    Brief: "Thanks—could you share a little more detail?",
  };
  return replies[tone];
}

export default function Home() {
  const [profile, setProfile] = useState("My name is Alex. I'm friendly, thoughtful, and direct. I usually keep conversations warm and practical.");
  const [incoming, setIncoming] = useState("");
  const [tone, setTone] = useState<Tone>("Warm");
  const [draft, setDraft] = useState("");
  const [copied, setCopied] = useState(false);

  const characterCount = useMemo(() => incoming.length, [incoming]);

  function generate() {
    if (!incoming.trim()) return;
    setDraft(makeDraft(incoming, tone, profile));
  }

  async function copyDraft() {
    if (!draft) return;
    await navigator.clipboard.writeText(draft);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  }

  return (
    <main className="shell">
      <header className="topbar">
        <div className="brand"><span className="brand-mark">D</span><span>DMP</span></div>
        <span className="demo-badge">Demo</span>
      </header>

      <section className="intro">
        <p className="eyebrow">Personal reply assistant</p>
        <h1>Draft the perfect response.</h1>
        <p>Teach DMP your style, paste a message, and review a reply before sending.</p>
      </section>

      <div className="workspace">
        <aside className="card profile-card">
          <div className="card-heading">
            <div><p className="step">01</p><h2>Your profile</h2></div>
            <span className="status-dot" title="Saved locally">•</span>
          </div>
          <label htmlFor="profile">How should DMP speak for you?</label>
          <textarea id="profile" value={profile} onChange={(event) => setProfile(event.target.value)} rows={7} />
          <p className="hint">Add your name, communication style, and important facts.</p>
        </aside>

        <section className="card composer-card">
          <div className="card-heading">
            <div><p className="step">02</p><h2>Draft a reply</h2></div>
          </div>

          <label htmlFor="incoming">Incoming message</label>
          <textarea id="incoming" value={incoming} onChange={(event) => setIncoming(event.target.value)} placeholder="Paste the message you received…" rows={5} />
          <div className="field-meta"><span>{characterCount} characters</span></div>

          <fieldset>
            <legend>Tone</legend>
            <div className="tone-list">
              {tones.map((item) => (
                <button key={item} type="button" className={tone === item ? "tone active" : "tone"} onClick={() => setTone(item)}>{item}</button>
              ))}
            </div>
          </fieldset>

          <button className="generate" type="button" onClick={generate} disabled={!incoming.trim()}>
            <span>Generate draft</span><span aria-hidden="true">→</span>
          </button>
        </section>

        <section className="card reply-card">
          <div className="card-heading">
            <div><p className="step">03</p><h2>Review your draft</h2></div>
            {draft && <button type="button" className="copy" onClick={copyDraft}>{copied ? "Copied" : "Copy"}</button>}
          </div>

          {draft ? (
            <textarea className="draft" aria-label="Reply draft" value={draft} onChange={(event) => setDraft(event.target.value)} rows={10} />
          ) : (
            <div className="empty-state">
              <div className="empty-icon">✦</div>
              <h3>Ready when you are</h3>
              <p>Your draft will appear here for review.</p>
            </div>
          )}
          <p className="privacy-note"><span>✓</span> Demo drafts are never sent automatically.</p>
        </section>
      </div>
    </main>
  );
}
