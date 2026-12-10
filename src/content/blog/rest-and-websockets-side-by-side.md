---
title: "REST and WebSockets side by side: how CollabSphere splits the work"
description: "Why CollabSphere keeps persistent data behind a REST API and uses Socket.io only for live events like chat, presence and call signalling."
date: "2026-10-22"
category: "Case Study"
tags: ["Socket.io", "WebRTC", "Architecture", "React"]
---

CollabSphere is a team workspace: tasks, documents, chat, presence and video calls in one place. Early on I had to decide what travels over HTTP and what travels over a socket. Getting that split right made everything else simpler.

## The rule: REST owns state, sockets announce changes

- **REST API (Express + Prisma + PostgreSQL)** owns anything that must persist: workspaces, members and roles, tasks, documents. It's where validation and role-based access control live.
- **Socket.io** carries things that are *live*: new chat messages, who's online, typing indicators, and the signalling messages WebRTC needs to connect two browsers.

A socket event never becomes the source of truth. If a client misses an event, it can always reload from the API and be correct.

## Rooms map to workspaces

Every workspace is a Socket.io room. When a member connects, the server checks their token and membership before joining them to the room — the same access rules as the REST API, just enforced at connection time. A simplified sketch:

```ts
io.use(authenticateSocket);

io.on("connection", (socket) => {
  socket.on("workspace:join", async (workspaceId) => {
    if (!(await isMember(socket.data.userId, workspaceId))) return;
    socket.join(`ws:${workspaceId}`);
    socket.to(`ws:${workspaceId}`).emit("presence:online", socket.data.userId);
  });
});
```

## Video calls: the server only introduces the peers

WebRTC sends audio and video directly between browsers. The server's only job is signalling: relaying the offer, answer and ICE candidates so the two peers can find each other. After that, media never touches my backend — which keeps server costs flat no matter how many calls are running.

## What I'd tell my past self

Decide early which channel owns each piece of data, and write it down. Most real-time bugs I hit came from treating a socket event as if it were a database write.
