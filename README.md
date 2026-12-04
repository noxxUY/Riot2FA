<div align="center">

<img src="assets/hero.png" alt="Riot2FA" width="100%" />

# Riot2FA

**Two-factor authentication for your Riot Games accounts — right on your Mac or Windows PC. No phone needed.**

![platform](https://img.shields.io/badge/platform-macOS%20%7C%20Windows-000000?style=for-the-badge)
![status](https://img.shields.io/badge/status-in%20development-FF4E58?style=for-the-badge)
![built with](https://img.shields.io/badge/built%20with-Rust%20%2B%20Tauri-000000?style=for-the-badge)

</div>

---

## What is it?

Riot2FA is a desktop app that manages the Riot Mobile verification codes for your
Riot Games accounts, so you can approve logins and queue ranked without a phone.

You sign in once per account; the app enables Riot Mobile verification, keeps the
secret **encrypted on your machine**, and generates valid 6-digit codes on demand.

> **macOS and Windows.** The Windows build has no app lock: it opens straight to
> your accounts, and the vault key is protected by your Windows login.

## Download

Grab the latest build from [Releases](https://github.com/noxxUY/Riot2FA/releases/latest):

| Platform | File |
|---|---|
| Windows (x64) | `Riot2FA_0.1.0_x64-setup.exe` (installer) or `Riot2FA_0.1.0_x64_en-US.msi` |
| macOS (Apple Silicon) | `Riot2FA_0.1.0_aarch64.dmg` |

The builds aren't code-signed yet. On Windows, SmartScreen may warn you: click
**More info → Run anyway**. On macOS, right-click the app → **Open** → **Open**.
Windows needs the WebView2 runtime, which ships with Windows 10/11; the installer
fetches it if it's missing.

## Features

- **One click to copy** — codes stay blurred until you click; one click reveals and
  copies the current code, then it hides itself again.
- **Sign in with Riot** — add an account by logging in; no secret keys to paste by
  hand. Each login runs in a private session, so you can add several accounts.
- **Encrypted on your machine** — the account vault is encrypted with
  XChaCha20-Poly1305; the master key lives in the macOS Keychain or in Windows
  Credential Manager.
- **Touch ID (macOS)** — unlock the app with Touch ID or your Mac password.
- **Windows** — no lock screen; opens straight to your codes.
- **Every account together** — main, smurfs and each region in one list.
- **Themes** — Light, Dark, Red and Graphite, switchable anytime.
- **Multi-language** — follows your system language (English, Spanish, and more).
- **Import** — bring accounts in from a backup code, compatible with the
  `RIOT2FA1-` share format.

## Screenshots

<div align="center">
<img src="assets/onboarding.png" alt="Onboarding" width="30%" />
&nbsp;&nbsp;
<img src="assets/themes.png" alt="Themes" width="30%" />
&nbsp;&nbsp;
<img src="assets/accounts.png" alt="Accounts list" width="30%" />
</div>

## How it works

| Area | Approach |
|---|---|
| Codes | TOTP with **SHA-256** (Riot's variant), 30-second period, 6 digits |
| Adding an account | In-app Riot login captures the session and enables Riot Mobile verification to retrieve the secret |
| Storage | Encrypted vault (XChaCha20-Poly1305); master key in the OS keychain |
| Unlock | macOS: Touch ID / Mac password. Windows: none (key in Credential Manager) |
| Import | Decodes `RIOT2FA1-` backup codes |

The core logic runs in Rust; nothing leaves your machine on its own.

## Tech stack

- **Rust** + **Tauri 2** — native shell using the system WebView (no bundled browser)
- **Svelte 5** + **TypeScript** + **Vite** — UI
- **chacha20poly1305**, **keyring**, **robius-authentication** — security

## Development

Requirements: [Rust](https://rustup.rs/), Node.js and [pnpm](https://pnpm.io/).

```bash
pnpm install
pnpm tauri dev
```

Build a release bundle:

```bash
pnpm tauri build
```

On Windows you also need the Visual Studio C++ build tools. The bundles end up in
`src-tauri/target/release/bundle/` (`nsis/` and `msi/` on Windows, `dmg/` and
`macos/` on macOS).

## Requirements for your account

- Email-based two-factor authentication must already be enabled on your Riot
  account (Riot requires it before Riot Mobile verification can be turned on).
- Only use this on accounts you own.

## Disclaimer

Riot2FA is an independent project and is **not affiliated with, endorsed by, or
sponsored by Riot Games**. "Riot Games" and related marks are trademarks of Riot
Games, Inc.
