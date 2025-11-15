# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a Tauri v2 desktop application using React 19, TypeScript, and Vite for the frontend. The project combines Rust (backend/native) with React (frontend/UI).

## Technology Stack

**Frontend:**
- React 19 with TypeScript
- Vite for build tooling and dev server
- React JSX transformation

**Backend:**
- Tauri v2 framework
- Rust with serde for serialization
- tauri-plugin-opener for system integrations

**Package Manager:**
- Uses `bun` (configured in tauri.conf.json)

## Development Commands

### Frontend Development
```bash
# Start Vite dev server only (port 1420)
bun run dev

# Type-check and build frontend
bun run build

# Preview production build
bun run preview
```

### Tauri Development
```bash
# Run Tauri app in development mode (starts both Vite and Tauri)
bun run tauri dev

# Build production Tauri app
bun run tauri build

# Access other Tauri CLI commands
bun run tauri [command]
```

### Rust/Cargo Commands
```bash
# Build Rust backend only
cd src-tauri && cargo build

# Run Rust tests
cd src-tauri && cargo test

# Check Rust code without building
cd src-tauri && cargo check
```

## Architecture

### Frontend-Backend Communication

- **Tauri Commands**: Rust functions exposed to frontend via `#[tauri::command]` macro
  - Registered in `src-tauri/src/lib.rs` using `tauri::generate_handler![]`
  - Called from React using `invoke()` from `@tauri-apps/api/core`
  - Example: `invoke("greet", { name })` calls Rust `greet(name: &str)` function

### Project Structure

```
src/                    # React frontend source
  ├── App.tsx          # Main React component
  ├── main.tsx         # React app entry point
  └── assets/          # Frontend assets

src-tauri/             # Rust backend
  ├── src/
  │   ├── lib.rs       # Tauri app setup, command registration
  │   └── main.rs      # Binary entry point (just calls lib.rs::run())
  ├── Cargo.toml       # Rust dependencies
  └── tauri.conf.json  # Tauri configuration

dist/                  # Vite build output (referenced in tauri.conf.json)
```

### Key Configuration Details

**Vite Server (vite.config.ts):**
- Fixed port: 1420 (required by Tauri)
- HMR port: 1421
- Ignores `src-tauri` directory in watch mode

**TypeScript Config:**
- Strict mode enabled
- Bundler module resolution
- Unused locals/parameters enforcement

**Tauri Library Structure:**
- Library name: `confetti_lib` (note the `_lib` suffix to avoid Windows naming conflicts)
- Crate types: `["staticlib", "cdylib", "rlib"]`
- Entry point is `lib.rs` not `main.rs`

## Adding New Tauri Commands

1. Define command in `src-tauri/src/lib.rs` with `#[tauri::command]` attribute
2. Add to `generate_handler![]` macro in the same file
3. Invoke from React using `invoke("command_name", { args })`

## Development Notes

- The project uses Tauri v2 (ensure documentation references are for v2, not v1)
- Bun is the configured package manager; use `bun` instead of `npm` or `yarn`
- The Rust library must be named with `_lib` suffix due to Windows cargo limitations
- Frontend runs on fixed port 1420; ensure it's available before starting dev server
