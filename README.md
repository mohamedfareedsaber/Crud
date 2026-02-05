# Winbox Web (MERN)

Enterprise-style web control plane for MikroTik RouterOS with monitoring, firewalling, web filtering, quota control, analytics, and backup/restore.

## Project Tree

```text
.
├── backend
│   ├── config
│   ├── controllers
│   ├── middleware
│   ├── models
│   ├── routes
│   ├── services
│   ├── utils
│   ├── .env.example
│   ├── package.json
│   └── server.js
└── frontend
    ├── src
    │   ├── api
    │   ├── components
    │   ├── hooks
    │   ├── pages
    │   ├── store
    │   ├── types
    │   ├── App.tsx
    │   ├── index.css
    │   └── main.tsx
    ├── index.html
    ├── package.json
    ├── postcss.config.js
    ├── tailwind.config.js
    ├── tsconfig.json
    └── vite.config.ts
```

## Backend Setup

```bash
cd backend
cp .env.example .env
npm install
npm run dev
```

## Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

## Security / Ops Notes

- Set strong `JWT_SECRET` and `CREDENTIAL_SECRET`.
- Credential passwords are encrypted at rest (`crypto-js` AES).
- Routes are secured by JWT + RBAC (`admin`, `user`).
- Socket.IO realtime channel `torch:update` is included for live traffic charts.
