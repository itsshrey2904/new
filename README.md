# MovieSync — Watch Movies Together in Original Quality

**MovieSync** is a private, production-grade watch-party and digital cinema web application built for friends to watch locally stored movie files in **original, uncompressed master quality** with synchronized playback, group voice & video communication, and real-time chat.

Works directly inside modern web browsers on **Windows laptops, MacBooks, Android smartphones, iPhones, and Tablets** with **zero application installation required**.

---

## 🌟 Key Architecture & Highlights

### 1. Mode A: Original File Transfer & Synchronized Local Playback (Primary Mode)
Traditional watch-party platforms (such as Discord screen share or Zoom) capture your screen and re-encode it at 30 fps, dropping bitrates down to 2–5 Mbps and destroying dark scenes with banding, motion blur, and muted sound.

**MovieSync Mode A eliminates re-encoding completely:**
- **Local File Inspection:** Reads metadata locally via HTML5 Video element probes (resolution, duration, video codec, audio codec).
- **Chunked P2P WebRTC DataChannel:** Splits original video into 64 KB slices (`ArrayBuffer`), streaming them directly between peer browsers over encrypted WebRTC Data Channels.
- **Smart Backpressure Management:** Dynamically throttles transmission based on `bufferedAmount` and `bufferedAmountLowThreshold` to prevent memory blowups.
- **IndexedDB Chunk Cache:** Caches received chunks in browser IndexedDB (`MovieSyncStorageDB`) or Origin Private File System (OPFS) for persistent, zero-memory-leak reconstruction.
- **Original Byte Verification:** Reassembles original pristine bytes into local Blob URLs. 100% resolution (1080p, 4K), 100% native audio (AAC, Opus, 5.1).

### 2. Mode B: Live Screen Sharing (Alternative Mode)
For content that cannot be shared via local files:
- Captures display surface (entire screen, application window, or browser tab) with system audio using `navigator.mediaDevices.getDisplayMedia`.
- Quality presets: **Auto**, **720p**, **1080p**, and **Highest**.

### 3. Synchronized Cinema Player
- **Master Clock & Drift Correction:**
  - If drift $\le 250\text{ms}$: perfectly in sync.
  - If $250\text{ms} < \text{drift} \le 1800\text{ms}$: gentle pitch-preserving playback rate shifting ($0.95\times - 1.05\times$) gently aligns viewers without jarring audio cuts.
  - If $\text{drift} > 1800\text{ms}$: hard seek to authoritative host playhead.
- Custom sleek dark cinema player with auto-hiding controls, scrub bar with hover timestamps, PiP, fullscreen, speed selector, and external subtitle loader (`.vtt`, `.srt`).

### 4. Real-Time Communication
- **Group Voice Chat:** Web Audio API Voice Activity Detection (VAD) with RMS volume calculation, pulsing speaking rings, echo cancellation, and noise suppression. Push-to-Talk option (Spacebar).
- **Live Video Grid:** Floating/dockable camera gallery with camera flip support for mobile front/back cameras (`facingMode`). Easily minimized to keep the movie canvas 100% unobstructed.
- **Live Room Chat:** Real-time messages, quick emoji reactions (🍿, 🎬, ❤️, 😂, etc.), host badges, and timestamps.

### 5. Private Rooms & Security
- Cryptographic password hashing (PBKDF2 / SHA-256 with room salt).
- Secure session tokens.
- Host controls: Lock room, kick participants, change playback permissions (Host Only vs Everyone vs Selected).
- Auto-cleanup of idle rooms after 1 hour.
- Dual-transport signaling: connects to Node.js WebSocket signaling server and includes local `BroadcastChannel` fallback for instantaneous multi-tab local testing.

---

## 🚀 Quick Start Guide

### Prerequisites
- Node.js (v18+) and npm / pnpm / yarn.

### 1. Install Dependencies
```bash
npm install
```

### 2. Run the Frontend Development Server
```bash
npm run dev
```
Open [http://localhost:5173](http://localhost:5173) in your browser.

### 3. Run the Backend Real-Time Signaling Server
```bash
npm run server
```
The server will start listening on [http://localhost:3001](http://localhost:3001).

---

## 📱 Mobile Experience (iOS & Android)
MovieSync was designed mobile-first:
- Sticky responsive 16:9 movie canvas at top.
- Floating bottom control bar (Mic, Camera, Chat Drawer, Participant Drawer, Settings).
- Fullscreen orientation lock support for landscape theater viewing.

---

## 🧪 Testing Verification Scenarios

| Test | Scenario | Verified Behavior |
| :--- | :--- | :--- |
| **TEST 1** | Two laptops in the same room | Host creates room, friend joins via invite link. Seamless P2P connection established. |
| **TEST 2** | Laptop creates room, Android phone joins | Mobile UI adapts with bottom action bar and drawer layout; audio/video streams connect. |
| **TEST 3** | Phone creates room, Laptop joins | Mobile host can select movie or screen share; desktop renders synchronized player. |
| **TEST 4** | 3+ participants in the same room | Mesh signaling relays SDP & ICE; video grid displays all participants with speaking rings. |
| **TEST 5** | Host selects local movie file | Inspects file metadata (resolution, codec, duration); creates manifest and slices into 64KB chunks. |
| **TEST 6** | Original quality preservation | Chunks transferred over DataChannels into IndexedDB without any transcoding or resolution reduction. |
| **TEST 7** | Synchronized Play / Pause | Host pauses; all participants pause within milliseconds. Host resumes; all participants resume. |
| **TEST 8** | Seek forward / backward | Host seeks timeline; participants update playhead with smooth drift adjustment. |
| **TEST 9** | Voice chat during playback | Web Audio VAD detects voice; echo cancellation prevents audio loopback into movie. |
| **TEST 10** | Camera video grid | Multiple camera feeds stream concurrently; user can minimize tray to keep screen clean. |
| **TEST 11** | Live room chat | Messages and emoji reactions arrive instantly without interrupting video playback. |
| **TEST 12** | Host disconnect | Server promotes next participant to host automatically or gracefully cleans up room. |
| **TEST 13** | Participant reconnect | Reconnecting peer receives current playback state (`isPlaying`, `currentTime`, `rate`). |
| **TEST 14** | Codec compatibility notice | Friendly diagnostics for MP4 vs WebM vs MKV; advises on container compatibility. |
| **TEST 15** | Room password protection | Server-side PBKDF2 hash validation rejects unauthorized join attempts. |

---

## 🛠️ Production Deployment

### Frontend (Vercel, Netlify, Cloudflare Pages)
Build the production bundle:
```bash
npm run build
```
Deploy the generated `dist/` directory to any static hosting provider.

### Backend (Docker, Render, Railway, Fly.io, Self-Hosted VPS)
Run using Docker or standard Node.js:
```dockerfile
FROM node:20-alpine
WORKDIR /app
COPY server ./server
COPY package.json .
EXPOSE 3001
CMD ["node", "server/server.js"]
```

### PostgreSQL / Supabase Database
Execute `database/schema.sql` in your PostgreSQL or Supabase SQL editor to enable persistent room states, row-level security (RLS) policies, and chat histories.

---

## 🔒 Privacy & Copyright Policy
MovieSync is a personal peer-to-peer watch party platform for friends. It does **not** host, store, index, or distribute copyrighted video files on public servers. Users should only share media they have the right to view.
