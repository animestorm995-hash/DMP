# DMP

DMP is a draft-only personal AI messaging assistant. It helps a busy person generate replies that match their communication style while keeping the final send decision with the user.

## MVP features

- Personal profile and approved knowledge
- Drafting from incoming messages
- Tone selection
- Multiple demo reply styles
- Editable drafts
- Copy-to-clipboard flow
- No automatic sending

## Stack

- Next.js App Router
- React
- TypeScript
- CSS Modules / global CSS
- Local demo engine with no API key

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Privacy

The demo stores profile text only in the browser state. It does not send messages to a server or messaging app.
