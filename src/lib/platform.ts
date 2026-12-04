// Windows build has no app lock: the vault key lives in Windows Credential
// Manager, tied to the user's Windows session.
export const isWindows =
  typeof navigator !== "undefined" && /Windows/i.test(navigator.userAgent);
