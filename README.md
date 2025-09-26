# Stickers - Markdown Notes App

A clean, focused notes application built with Tauri, React, and TypeScript. Features WYSIWYG Markdown editing with a single-note design philosophy.

## Features

- **WYSIWYG Markdown Editing**: Write in Markdown with real-time preview using Tiptap editor
- **Todo Lists**: Create and manage task lists with checkboxes
- **Keyboard Shortcuts**: Use Command+T to create todo lists, Command+B for bold, Command+I for italic
- **Notion-like Styling**: Clean, elegant typography and design inspired by Notion
- **Always on Top**: Window stays above other applications to prevent being covered
- **Single Note Focus**: Clean, distraction-free writing experience
- **Local Storage**: Content is automatically saved to your local storage
- **Minimal UI**: No toolbar, keyboard shortcuts only
- **Cross-platform**: Built with Tauri for Windows, macOS, and Linux

## Tech Stack

- **Frontend**: React + TypeScript + Tiptap Editor
- **Desktop**: Tauri 2.0
- **Backend**: Rust
- **Styling**: Tailwind CSS (utility classes)

## Development

### Prerequisites

- Node.js 18+
- Rust 1.70+
- Tauri CLI

### Setup

```bash
npm install
npm run dev
```

### Build

```bash
npm run build
npm run tauri build
```

## Recommended IDE Setup

- [VS Code](https://code.visualstudio.com/) + [Tauri](https://marketplace.visualstudio.com/items?itemName=tauri-apps.tauri-vscode) + [rust-analyzer](https://marketplace.visualstudio.com/items?itemName=rust-lang.rust-analyzer)
