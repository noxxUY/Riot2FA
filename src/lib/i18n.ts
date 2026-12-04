import { isWindows } from "./platform";

export type Lang = "en" | "es" | "pt" | "ru";
export const LANGS: Lang[] = ["en", "es", "pt", "ru"];

type Dict = Record<string, string>;

const en: Dict = {
  appName: "Riot2FA",
  add: "Add", cancel: "Cancel", close: "Close", back: "Back", continue: "Continue",
  accounts: "Accounts", settings: "Settings",
  tipImport: "Import", tipSettings: "Settings", tipLock: "Lock", tipAdd: "Add",

  welcomeSub: "Your Riot verification codes, on your Mac. No phone.",
  featCopyTitle: "One click to copy",
  featCopyDesc: "Click an account and the code is ready to paste into Riot.",
  featEncTitle: "Encrypted on this Mac",
  featEncDesc: "Opens only with Touch ID or your Mac password.",
  featAllTitle: "All your accounts together",
  featAllDesc: "Main, smurfs and every region's account, in one list.",
  getStarted: "Get started",

  themeTitle: "Choose how it looks",
  themeSub: "You can change it anytime in Settings.",
  themeLight: "Light", themeDark: "Dark", themeRed: "Red", themeGraphite: "Graphite",

  protectTitle: "How do we protect it?",
  protectSub: "Riot2FA will ask for this every time you open it.",
  touchId: "Touch ID",
  touchIdDesc: "Just a fingertip. The fastest way.",
  macPassword: "Mac password",
  macPasswordDesc: "The same one you use to log into your Mac.",
  recommended: "Recommended",
  protectNote: "Your accounts are stored encrypted on this Mac. Locked, nobody can see the codes.",

  howtoTitle: "How to link an account",
  howtoSub: "Once per account. It takes a minute.",
  step1Title: "Turn on an authenticator app in Riot",
  step1Desc: "In your Riot account's Security settings, choose to verify with an app. Riot shows a QR and a key.",
  step2Title: "Add it to Riot2FA",
  step2Desc: "Click Add, type your Riot ID and paste the key Riot gave you.",
  step3Title: "Confirm with the code",
  step3Desc: "Click the account to copy its 6-digit code and paste it into Riot. Done.",
  goToAccounts: "Go to my accounts",

  lockedTitle: "Riot2FA is locked",
  lockedSub: "Unlock it to see your codes.",
  unlockTouch: "Unlock with Touch ID",
  usePassword: "Use your Mac password",
  passwordPlaceholder: "Mac password",
  unlock: "Unlock",
  unlocking: "Unlocking…",
  unlockFailed: "Couldn't unlock. Try again.",

  searchPlaceholder: "Search by Riot ID or label",
  clickToCopy: "Click to copy",
  copied: "Copied",
  copyHint: "Click an account to see and copy its code",
  noResults: "No account matches",
  emptyTitle: "No accounts yet",
  emptySub: "Add your first Riot account to see its code here.",
  import: "Import",
  addAccount: "Add account",
  importDrop: "Drop a file here",
  importDropSub: "A Riot2FA backup or a screenshot of the QR.",
  importChoose: "Choose file…",
  importPasteLabel: "Or paste an import code",
  importPastePh: "RIOT2FA1-…",
  importBtn: "Import",

  addTitle: "Add account",
  addSub: "Use the details Riot shows when you turn on the authenticator app.",
  addSignInTitle: "Add your Riot account",
  addSignInBody: "Sign in with Riot and we set it up for you — no keys to copy by hand.",
  addSignInNote: "This turns on Riot Mobile verification for this account. You need email 2FA already enabled.",
  addSignInBtn: "Sign in with Riot",
  addSigningIn: "Waiting for sign-in…",
  addActivating: "Setting up…",
  retry: "Try again",
  addViaLogin: "Sign in with Riot",
  addViaLoginHint: "We open Riot's login and set it up for you.",
  orManual: "or enter it by hand",
  riotIdLabel: "Riot ID",
  riotIdPh: "Name#TAG",
  labelLabel: "Label",
  optional: "optional",
  labelPh: "Main, smurf…",
  regionLabel: "Region",
  secretLabel: "Secret key",
  secretHint: "It's under the QR, where it says you can't scan it.",
  riotIdError: "Enter your Riot ID with the tag, e.g. noxx#LAS.",
  secretError: "Paste the full key Riot shows (16+ characters).",

  secTheme: "Theme",
  secSecurity: "Security",
  unlockWith: "Unlock with",
  autoLock: "Lock when idle",
  autoLock1: "After 1 minute", autoLock5: "After 5 minutes",
  autoLock15: "After 15 minutes", autoLockNever: "Never",
  hideCode: "Hide the code again",
  hide5: "After 5 seconds", hide10: "After 10 seconds", hide30: "After 30 seconds",
  encNote: "Accounts are stored encrypted on this Mac. They're only decrypted after you unlock.",

  welcomeSubWin: "Your Riot verification codes, on your PC. No phone.",
  featEncTitleWin: "Encrypted on this PC",
  featEncDescWin: "The key is kept in Windows Credential Manager, tied to your Windows account.",
  encNoteWin: "Accounts are stored encrypted on this PC. The key lives in Windows Credential Manager.",
  secHelp: "Help",
  replayTutorial: "See the tutorial again",
  aboutNote: "Riot2FA 1.0 · Standalone app, not affiliated with Riot Games.",

  toastCopied: "Code copied",
  toastAdded: "Account added",
};

const es: Dict = {
  appName: "Riot2FA",
  add: "Añadir", cancel: "Cancelar", close: "Cerrar", back: "Atrás", continue: "Continuar",
  accounts: "Cuentas", settings: "Ajustes",
  tipImport: "Importar", tipSettings: "Ajustes", tipLock: "Bloquear", tipAdd: "Añadir",

  welcomeSub: "Tus códigos de verificación de Riot, en tu Mac. Sin teléfono.",
  featCopyTitle: "Un clic y está copiado",
  featCopyDesc: "Hacé clic en una cuenta y el código queda listo para pegar en Riot.",
  featEncTitle: "Cifrado en este Mac",
  featEncDesc: "Se abre solo con Touch ID o con la contraseña de tu Mac.",
  featAllTitle: "Todas tus cuentas juntas",
  featAllDesc: "Main, smurfs y la de cada región, en una sola lista.",
  getStarted: "Empezar",

  themeTitle: "Elegí cómo se ve",
  themeSub: "Podés cambiarlo cuando quieras en Ajustes.",
  themeLight: "Claro", themeDark: "Oscuro", themeRed: "Rojo", themeGraphite: "Grafito",

  protectTitle: "¿Cómo la protegemos?",
  protectSub: "Riot2FA te lo va a pedir cada vez que la abras.",
  touchId: "Touch ID",
  touchIdDesc: "Apoyás el dedo y listo. Lo más rápido.",
  macPassword: "Contraseña del Mac",
  macPasswordDesc: "La misma con la que entrás a tu Mac.",
  recommended: "Recomendado",
  protectNote: "Tus cuentas se guardan cifradas en este Mac. Sin desbloquear, nadie puede ver los códigos.",

  howtoTitle: "Cómo vincular una cuenta",
  howtoSub: "Una sola vez por cuenta. Tarda un minuto.",
  step1Title: "Activá la app autenticadora en Riot",
  step1Desc: "En Seguridad de tu cuenta de Riot, elegí verificar con una app. Riot te muestra un QR y una clave.",
  step2Title: "Añadila en Riot2FA",
  step2Desc: "Hacé clic en Añadir, escribí tu Riot ID y pegá la clave que te dio Riot.",
  step3Title: "Confirmá con el código",
  step3Desc: "Hacé clic en la cuenta para copiar su código de 6 dígitos y pegalo en Riot. Listo.",
  goToAccounts: "Ir a mis cuentas",

  lockedTitle: "Riot2FA está bloqueada",
  lockedSub: "Desbloqueala para ver tus códigos.",
  unlockTouch: "Desbloquear con Touch ID",
  usePassword: "Usar la contraseña del Mac",
  passwordPlaceholder: "Contraseña del Mac",
  unlock: "Desbloquear",
  unlocking: "Desbloqueando…",
  unlockFailed: "No se pudo desbloquear. Probá de nuevo.",

  searchPlaceholder: "Buscar por Riot ID o etiqueta",
  clickToCopy: "Clic para copiar",
  copied: "Copiado",
  copyHint: "Hacé clic en una cuenta para ver y copiar su código",
  noResults: "Ninguna cuenta coincide",
  emptyTitle: "Todavía no hay cuentas",
  emptySub: "Añadí tu primera cuenta de Riot para ver su código acá.",
  import: "Importar",
  addAccount: "Añadir cuenta",
  importDrop: "Soltá un archivo acá",
  importDropSub: "Un respaldo de Riot2FA o una captura del QR.",
  importChoose: "Elegir archivo…",
  importPasteLabel: "O pegá un código de importación",
  importPastePh: "RIOT2FA1-…",
  importBtn: "Importar",

  addTitle: "Añadir cuenta",
  addSub: "Usá los datos que te muestra Riot al activar la app autenticadora.",
  addSignInTitle: "Agregá tu cuenta de Riot",
  addSignInBody: "Iniciás sesión con Riot y lo configuramos por vos — sin claves para copiar a mano.",
  addSignInNote: "Esto activa la verificación Riot Mobile en esta cuenta. Necesitás tener ya el 2FA por email puesto.",
  addSignInBtn: "Iniciar sesión con Riot",
  addSigningIn: "Esperando el inicio de sesión…",
  addActivating: "Configurando…",
  retry: "Reintentar",
  addViaLogin: "Iniciar sesión con Riot",
  addViaLoginHint: "Abrimos el login de Riot y lo configuramos por vos.",
  orManual: "o cargala a mano",
  riotIdLabel: "Riot ID",
  riotIdPh: "Nombre#TAG",
  labelLabel: "Etiqueta",
  optional: "opcional",
  labelPh: "Main, smurf…",
  regionLabel: "Región",
  secretLabel: "Clave secreta",
  secretHint: "Está debajo del QR, donde dice que no podés escanearlo.",
  riotIdError: "Escribí tu Riot ID con el tag, por ejemplo noxx#LAS.",
  secretError: "Pegá la clave completa que te muestra Riot (16 caracteres o más).",

  secTheme: "Tema",
  secSecurity: "Seguridad",
  unlockWith: "Desbloquear con",
  autoLock: "Bloquear si no la uso",
  autoLock1: "Después de 1 minuto", autoLock5: "Después de 5 minutos",
  autoLock15: "Después de 15 minutos", autoLockNever: "Nunca",
  hideCode: "Volver a ocultar el código",
  hide5: "A los 5 segundos", hide10: "A los 10 segundos", hide30: "A los 30 segundos",
  encNote: "Las cuentas se guardan cifradas en este Mac. Sólo se descifran después de desbloquear.",

  welcomeSubWin: "Tus códigos de verificación de Riot, en tu PC. Sin teléfono.",
  featEncTitleWin: "Cifrado en esta PC",
  featEncDescWin: "La clave queda en el Administrador de credenciales de Windows, atada a tu usuario.",
  encNoteWin: "Las cuentas se guardan cifradas en esta PC. La clave vive en el Administrador de credenciales de Windows.",
  secHelp: "Ayuda",
  replayTutorial: "Ver el tutorial otra vez",
  aboutNote: "Riot2FA 1.0 · App independiente, no está afiliada a Riot Games.",

  toastCopied: "Código copiado",
  toastAdded: "Cuenta añadida",
};

const MESSAGES: Record<Lang, Dict> = { en, es, pt: {}, ru: {} };

export function detectLang(): Lang {
  const raw =
    (typeof navigator !== "undefined" && (navigator.language || navigator.languages?.[0])) || "en";
  const code = raw.toLowerCase().slice(0, 2);
  return (LANGS as string[]).includes(code) ? (code as Lang) : "en";
}

export function translator(lang: Lang) {
  const lookup = (key: string) => MESSAGES[lang]?.[key] ?? en[key];
  return (key: string): string =>
    (isWindows ? lookup(key + "Win") : undefined) ?? lookup(key) ?? key;
}
