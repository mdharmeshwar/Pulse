# Prompt Engineering & System Directives

This document outlines the architectural prompt engineering strategy, system directives, and design guidelines used during the development and refactoring of the Pulse Chat application.

---

## 1. System Architecture Prompt

> "Design a full-stack real-time chat application using React 18, TypeScript, Tailwind CSS, Framer Motion, and Socket.io. Ensure complete channel isolation where WebSocket events stay strictly scoped within designated rooms. Structure the application cleanly using single-responsibility components, custom hooks for WebSocket event management, and a shared socket singleton to prevent duplicate connections during React StrictMode re-renders."

---

## 2. Core Engineering Directives

- **Strict Room Isolation**: All WebSocket handlers (`join_room`, `send_message`, `typing_start`, `typing_stop`, `leave_room`) must execute using `io.to(room)` to ensure messages and presence state never leak across channels.
- **Clean Lifecycle Cleanup**: Every `useEffect` binding socket event listeners must explicitly remove its listeners (`socket.off(...)`) on unmount to prevent memory leaks and duplicate handlers.
- **Zero Comment Policy in Production**: Maintain clean, self-documenting code without unnecessary inline comments, dead logic, or temporary boilerplate.
- **Type Safety**: Enforce strict TypeScript typing across all component props, custom hooks, and WebSocket payload interfaces.

---

## 3. Visual & UX Design Directive

> "Create a premium dark-mode interface inspired by Linear, Slack, and Vercel. Incorporate glassmorphism elements, subtle border gradients, interactive hover states, micro-animations, and ambient background gradient orbs. Use a cyan/blue accent color scheme with dark ink backgrounds (`#070710`)."

---

## 4. Feature Iteration Directives

- **Illustrated Personas**: Replaced basic color swatches with 12 custom vector SVG avatar personas (6 female, 6 male) with unique hairstyles, skin tones, and facial details.
- **File & Document Uploads**: Enabled real-time file sharing. Read selected files as Base64 data URLs, display preview chips prior to sending, and render inline image previews or styled download cards inside message bubbles.
- **Typing Auto-Timeout**: Broadcast typing indicators when users type, with an automatic 3-second debounced cleanup timer to hide indicators after inactivity.
- **Mobile Gesture Drawer**: Implement a swipeable sidebar drawer for mobile viewports using Framer Motion drag gestures and backdrop blurs.
