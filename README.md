# Pulse — Real-Time Chat

Pulse is a production-grade, real-time messaging application designed for speed, room isolation, and modern web aesthetics. Inspired by Slack, Discord, and Linear, it features a glassmorphism dark theme, smooth micro-interactions, custom illustrated avatar personas, and instant document/file sharing.

---

## Technical Highlights

- **Full-Stack Architecture**: React 18 + TypeScript + Vite frontend powered by a Node.js + Express + Socket.io backend.
- **Strict Channel Isolation**: WebSocket events (`send_message`, `typing_start`, `typing_stop`, `room_users`) are isolated strictly per channel via Socket.io rooms.
- **Illustrated Personas**: 12 custom vector avatars (6 female, 6 male) with custom skin tones, hairstyles, and facial details.
- **Document & Image Sharing**: Send images (rendered with inline previews) and documents (rendered with download cards) via WebSocket byte transfers.
- **Resilient Realtime Presence**: Auto-reconnect handling, presence sync across room switches, debounced typing auto-timeouts, and React 18 StrictMode socket singleton lifecycle management.

---

## Tech Stack

### Frontend
- **Framework**: React 18 with TypeScript & Vite
- **Styling**: Tailwind CSS, custom glassmorphism utilities, CSS blur filters
- **Animations**: Framer Motion (page transitions, spring physics, swipe gestures, layout animations)
- **Icons & Notifications**: Lucide React, React Hot Toast
- **Audio**: Web Audio API synthesized notification sound

### Backend
- **Server**: Node.js & Express
- **Realtime**: Socket.io (WebSocket engine with CORS handling and channel isolation)

---

## Features

1. **Authentication & Identity**: Quick onboarding with username selection and illustrated persona picker. Saved locally in `localStorage`.
2. **Channel System**: Four pre-configured channels (`#general`, `#tech-support`, `#announcements`, `#random`).
3. **Room Isolation**: Messages sent in one room never spill into another.
4. **Live Member Presence**: Real-time counter and presence indicator showing online members per channel.
5. **Typing Indicators**: Active typing indicator broadcast with automatic 3-second inactivity timeout.
6. **File & Image Upload**: Select and share images or documents with live previews and download triggers.
7. **Responsive Drawer**: Mobile-friendly sidebar drawer supporting left-swipe dismiss gestures.
8. **Audio Chime**: Web Audio API tone synthesis for incoming messages.

---

## Project Structure

```
├── server/
│   ├── index.js          # Express + Socket.io event server
│   └── package.json      # Backend dependencies
├── src/
│   ├── components/       # UI Components
│   │   ├── AnimatedBackground.tsx
│   │   ├── Avatar.tsx
│   │   ├── AvatarFace.tsx
│   │   ├── ChatHeader.tsx
│   │   ├── ConnectionStatus.tsx
│   │   ├── EmojiPicker.tsx
│   │   ├── EmptyState.tsx
│   │   ├── MessageBubble.tsx
│   │   ├── MessageInput.tsx
│   │   ├── MessageList.tsx
│   │   ├── Sidebar.tsx
│   │   └── TypingIndicator.tsx
│   ├── constants/        # Channels, avatar personas, timeouts
│   ├── context/          # UserContext state management
│   ├── hooks/            # useRealtimeChat hook (socket listeners)
│   ├── lib/              # Socket.io client singleton & audio utils
│   ├── pages/            # AuthScreen & Dashboard views
│   ├── types/            # Shared TypeScript interfaces
│   ├── App.tsx           # Main application shell
│   └── main.tsx          # App entrypoint
├── index.html            # HTML entrypoint with font preconnects
├── tailwind.config.js    # Design system, custom keyframes & colors
└── vite.config.ts        # Vite configuration & path aliases
```

---

## Getting Started

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn

### 1. Start the Backend Server
```bash
cd server
npm install
npm start
```
The server will start listening on `http://localhost:3001`.

### 2. Start the Frontend Application
In a separate terminal window at the project root:
```bash
npm install
npm run dev
```
Open `http://localhost:5173` in your browser. Open multiple windows or tabs to test real-time communication between users.

---

## Deployment Guidelines

### Backend (Socket.io)
Deploy the `server/` directory to a platform supporting persistent Node.js processes:
- **Render / Railway / Fly.io**: Deploy as a Node.js Web Service (`node index.js`).

### Frontend (Static Site)
Build and deploy the static bundle to **Vercel**, **Netlify**, or **Cloudflare Pages**:
```bash
npm run build
```
Set the environment variable `VITE_SOCKET_URL` to point to your deployed backend URL.

---

## Verification Commands

- `npm run typecheck` — Verify TypeScript type safety (Passed)
- `npm run lint` — Run ESLint rules (Passed)
- `npm run build` — Verify production build bundle (Passed)
