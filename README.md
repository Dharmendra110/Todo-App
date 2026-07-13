# Todo App

A React + Vite todo application that demonstrates four different state management approaches in one project:

- useState
- Context API
- Redux
- Redux Toolkit (RTK)

## Overview

This app is a simple learning project for comparing how state can be managed in React applications. Each implementation provides the same basic todo functionality while using a different pattern underneath.

## Features

- Add todos
- Mark todos as complete or incomplete
- Delete todos
- Switch between different state-management implementations
- Navigate between views with React Router

## Tech Stack

- React
- Vite
- React Router DOM
- Redux
- Redux Toolkit
- Tailwind CSS
- ESLint

## Project Structure

```text
src/
├── components/
│   ├── useState/
│   ├── ContextAPI/
│   ├── Redux/
│   └── RTK/
├── App.jsx
├── App.css
├── main.jsx
└── index.css
```

## Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Start the development server

```bash
npm run dev
```

Open the local URL shown in the terminal, usually:

```text
http://localhost:5173
```

## Available Scripts

```bash
npm run dev
npm run build
npm run preview
npm run lint
```

## Routes

- `/` → home page with implementation selector
- `/usestate` → useState version
- `/context` → Context API version
- `/redux` → Redux version
- `/rtk` → Redux Toolkit version

## Learning Goal

This project is useful for understanding how state management evolves from simple local state to more structured global state solutions.
