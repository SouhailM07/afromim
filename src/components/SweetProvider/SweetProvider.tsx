"use client";

/**
 * ============================================================
 *  SweetProvider — SweetAlert2-style dialogs for Next.js
 * ============================================================
 *
 * SETUP
 * -----
 * 1. Add Boxicons to your layout or _document:
 *    <link href="https://unpkg.com/boxicons@2.1.4/css/boxicons.min.css" rel="stylesheet" />
 *
 * 2. Add these keyframes to your globals.css:
 *
 *    @keyframes sweetIn   { from { opacity:0; transform:scale(.85) translateY(10px) } to { opacity:1; transform:scale(1) translateY(0) } }
 *    @keyframes sweetOut  { from { opacity:1; transform:scale(1) }                   to { opacity:0; transform:scale(.9) } }
 *    @keyframes toastIn   { from { opacity:0; transform:translateX(100%) }            to { opacity:1; transform:translateX(0) } }
 *    @keyframes toastOut  { from { opacity:1; transform:translateX(0) }               to { opacity:0; transform:translateX(110%) } }
 *    @keyframes drawCheck { from { stroke-dashoffset:40 }                             to { stroke-dashoffset:0 } }
 *    @keyframes spin      { from { transform:rotate(0deg) }                           to { transform:rotate(360deg) } }
 *
 * 3. Wrap your root layout:
 *
 *    import SweetProvider from '@/components/SweetProvider'
 *    export default function RootLayout({ children }) {
 *      return <SweetProvider>{children}</SweetProvider>
 *    }
 *
 * USAGE
 * -----
 *    import { useSweet } from '@/components/SweetProvider'
 *
 *    export default function MyPage() {
 *      const swal = useSweet()
 *
 *      // Simple variants
 *      await swal.success('Saved!', 'Your changes were saved.')
 *      await swal.error('Failed!', 'Something went wrong.')
 *      await swal.warning('Watch out!', 'This might break things.')
 *      await swal.alert('Hello!', 'Just a heads-up.', 'info')
 *
 *      // Confirmation — returns true (confirmed) or false (cancelled)
 *      const ok = await swal.confirm('Delete item?', 'This is permanent.')
 *      if (ok) deleteItem()
 *
 *      // Prompt — returns the string value or false if cancelled
 *      const name = await swal.prompt('Your name?', 'Full name', 'e.g. Jane Smith')
 *      if (name) console.log(name)
 *
 *      // Toast notification
 *      swal.toast('Done!', 'Profile updated.', 'success')
 *      swal.toast('Error', 'Upload failed.', 'error', 5000) // custom duration in ms
 *
 *      // Promise dialog — shows a loading dialog, then auto-transitions to success/error
 *      // The dialog closes automatically after success/error (no user interaction needed)
 *      await swal.promise(
 *        fetch('/api/save').then(r => r.json()),
 *        {
 *          loading: { title: 'Saving…', text: 'Please wait.' },
 *          success: (data) => ({ title: 'Saved!', text: `ID: ${data.id}` }),
 *          error:   (err)  => ({ title: 'Failed', text: err.message }),
 *          // Optional: how long (ms) to show the success/error dialog before auto-close (default: 2000)
 *          duration: 2500,
 *        }
 *      )
 *
 *      // The `success` and `error` values can also be plain objects (no function):
 *      await swal.promise(saveUser(), {
 *        loading: { title: 'Saving user…' },
 *        success: { title: 'User saved!' },
 *        error:   { title: 'Could not save user.' },
 *      })
 *
 *      // Full control — mirrors the SweetAlert2 .fire() API
 *      const result = await swal.fire({
 *        title: 'Are you sure?',
 *        text: 'This cannot be undone.',
 *        icon: 'warning',
 *        showCancelButton: true,
 *        confirmButtonText: 'Yes, do it',
 *        cancelButtonText: 'Never mind',
 *        timer: 5000,           // auto-close after 5s
 *        input: 'text',         // or 'textarea'
 *        inputLabel: 'Reason',
 *        inputPlaceholder: 'Why?',
 *      })
 *    }
 */

import {
  useState,
  useEffect,
  useCallback,
  useRef,
  createContext,
  useContext,
  type ReactNode,
  type CSSProperties,
} from "react";

// ─── Types ────────────────────────────────────────────────────────────────────

type IconVariant =
  | "success"
  | "error"
  | "warning"
  | "info"
  | "question"
  | "loading"
  | "default";

interface FireOptions {
  /** Dialog title */
  title?: string;
  /** Plain-text body */
  text?: string;
  /** Raw HTML body — use carefully */
  html?: string;
  /** Icon style: success | error | warning | info | question | loading */
  icon?: IconVariant;
  /** Alias for icon — kept for backwards compatibility */
  type?: IconVariant;
  /** Label of the confirm button */
  confirmButtonText?: string;
  /** Label of the cancel button */
  cancelButtonText?: string;
  /** Show the cancel button (default: false) */
  showCancelButton?: boolean;
  /** Show the confirm button (default: true) */
  showConfirmButton?: boolean;
  /** Override the confirm button hex color */
  confirmButtonColor?: string;
  /** Input type: 'text' | 'email' | 'password' | 'textarea' */
  input?: "text" | "email" | "password" | "number" | "textarea";
  /** Label above the input field */
  inputLabel?: string;
  /** Placeholder text for the input */
  inputPlaceholder?: string;
  /** Pre-filled input value */
  inputValue?: string;
  /** Auto-close after this many milliseconds */
  timer?: number;
  /** Internal — set by the provider on close animation */
  closing?: boolean;
  /** Internal — promise resolver injected by the provider */
  resolve?: (value: boolean | string | undefined) => void;
  /** Internal — unique id injected by the provider */
  id?: number;
}

// ─── Toast types ──────────────────────────────────────────────────────────────

interface ToastOptions {
  title?: string;
  text?: string;
  icon?: IconVariant;
  type?: IconVariant;
  duration?: number;
  id?: number;
  leaving?: boolean;
}

/** A static toast message descriptor */
interface ToastMessage {
  title?: string;
  text?: string;
}

/** Options accepted by swal.promise() */
interface PromiseDialogOptions<T> {
  /** Shown immediately while the promise is pending */
  loading: ToastMessage;
  /**
   * Shown on resolution. Pass a plain object or a function that receives
   * the resolved value and returns an object.
   */
  success: ToastMessage | ((data: T) => ToastMessage);
  /**
   * Shown on rejection. Pass a plain object or a function that receives
   * the error and returns an object.
   */
  error: ToastMessage | ((err: unknown) => ToastMessage);
  /**
   * How long (ms) the success / error dialog stays visible before
   * auto-closing. Default: 2000
   */
  duration?: number;
}

interface DialogContextValue {
  openDialog: (opts: FireOptions) => Promise<boolean | string | undefined>;
  updateDialog: (id: number, patch: Partial<FireOptions>) => void;
  closeDialogById: (id: number, value: boolean | string | undefined) => void;
}

interface ToastContextValue {
  addToast: (opts: Omit<ToastOptions, "id" | "leaving">) => number;
  removeToast: (id: number) => void;
}

interface SweetHook {
  /** Full control — pass any FireOptions */
  fire: (opts: FireOptions) => Promise<boolean | string | undefined>;
  /** Simple informational alert */
  alert: (
    title: string,
    text?: string,
    icon?: IconVariant,
  ) => Promise<boolean | string | undefined>;
  /** Confirmation dialog — resolves true (OK) or false (Cancel) */
  confirm: (
    title: string,
    text?: string,
    icon?: IconVariant,
  ) => Promise<boolean | string | undefined>;
  /** Text input dialog — resolves to the string value or false */
  prompt: (
    title: string,
    inputLabel?: string,
    inputPlaceholder?: string,
  ) => Promise<boolean | string | undefined>;
  /** Pre-configured success dialog */
  success: (
    title: string,
    text?: string,
    opts?: Partial<FireOptions>,
  ) => Promise<boolean | string | undefined>;
  /** Pre-configured error dialog */
  error: (
    title: string,
    text?: string,
    opts?: Partial<FireOptions>,
  ) => Promise<boolean | string | undefined>;
  /** Pre-configured warning dialog with cancel button */
  warning: (
    title: string,
    text?: string,
    opts?: Partial<FireOptions>,
  ) => Promise<boolean | string | undefined>;
  /** Slide-in toast notification */
  toast: (
    title: string,
    text?: string,
    icon?: IconVariant,
    duration?: number,
  ) => void;
  /**
   * Promise-tracking dialog.
   * Opens a non-dismissible loading dialog immediately, then transitions
   * to a success or error dialog based on the promise outcome.
   * The result dialog auto-closes after `duration` ms (default: 2000).
   *
   * @returns the resolved value so you can `await` it downstream if needed.
   *
   * @example
   * const user = await swal.promise(fetchUser(id), {
   *   loading: { title: 'Loading user…', text: 'Please wait.' },
   *   success: (u) => ({ title: 'Done!', text: u.name }),
   *   error:   (e) => ({ title: 'Error', text: String(e) }),
   * })
   */
  promise: <T>(
    promise: Promise<T>,
    opts: PromiseDialogOptions<T>,
  ) => Promise<T>;
}

// ─── Variant config (Tailwind + Boxicons) ────────────────────────────────────

interface VariantConfig {
  iconArea: string;
  iconClass: string;
  toastIcon: string;
  toastBorder: string;
  confirmBtn: string;
  timerBar: string;
  inputRing: string;
}

const VARIANTS: Record<string, VariantConfig> = {
  success: {
    iconArea: "bg-green-50 dark:bg-green-500/10 border-b border-green-100 dark:border-green-500/20",
    iconClass: "bx bx-check-circle text-green-600 dark:text-green-500",
    toastIcon: "bx bxs-check-circle text-green-500",
    toastBorder: "border-l-green-500",
    confirmBtn: "bg-green-600 hover:bg-green-700 shadow-green-200 dark:shadow-none",
    timerBar: "bg-green-500",
    inputRing: "focus:ring-green-400 focus:border-green-400",
  },
  error: {
    iconArea: "bg-red-50 dark:bg-red-500/10 border-b border-red-100 dark:border-red-500/20",
    iconClass: "bx bx-x-circle text-red-600 dark:text-red-500",
    toastIcon: "bx bxs-x-circle text-red-500",
    toastBorder: "border-l-red-500",
    confirmBtn: "bg-red-600 hover:bg-red-700 shadow-red-200 dark:shadow-none",
    timerBar: "bg-red-500",
    inputRing: "focus:ring-red-400 focus:border-red-400",
  },
  warning: {
    iconArea: "bg-red-50 dark:bg-red-500/10 border-b border-red-100 dark:border-red-500/20",
    iconClass: "bx bx-x-circle text-red-600 dark:text-red-500",
    toastIcon: "bx bxs-error text-amber-500",
    toastBorder: "border-l-red-500",
    confirmBtn: "bg-red-600 hover:bg-red-700 shadow-red-200 dark:shadow-none",
    timerBar: "bg-red-500",
    inputRing: "focus:ring-red-400 focus:border-red-400",
  },
  info: {
    iconArea: "bg-blue-50 dark:bg-blue-500/10 border-b border-blue-100 dark:border-blue-500/20",
    iconClass: "bx bx-info-circle text-blue-600 dark:text-blue-500",
    toastIcon: "bx bxs-info-circle text-blue-500",
    toastBorder: "border-l-blue-500",
    confirmBtn: "bg-blue-600 hover:bg-blue-700 shadow-blue-200 dark:shadow-none",
    timerBar: "bg-blue-500",
    inputRing: "focus:ring-blue-400 focus:border-blue-400",
  },
  question: {
    iconArea: "bg-violet-50 dark:bg-violet-500/10 border-b border-violet-100 dark:border-violet-500/20",
    iconClass: "bx bx-help-circle text-violet-600 dark:text-violet-500",
    toastIcon: "bx bxs-help-circle text-violet-500",
    toastBorder: "border-l-violet-500",
    confirmBtn: "bg-violet-600 hover:bg-violet-700 shadow-violet-200 dark:shadow-none",
    timerBar: "bg-violet-500",
    inputRing: "focus:ring-violet-400 focus:border-violet-400",
  },
  // Loading shares the default look; the spinner is rendered separately
  loading: {
    iconArea: "bg-muted border-b border-border",
    iconClass: "", // unused — spinner rendered instead
    toastIcon: "",
    toastBorder: "border-l-border",
    confirmBtn: "bg-primary hover:bg-primary/90 text-primary-foreground",
    timerBar: "bg-border",
    inputRing: "focus:ring-border focus:border-border",
  },
  default: {
    iconArea: "bg-muted border-b border-border",
    iconClass: "bx bx-bell text-muted-foreground",
    toastIcon: "bx bxs-bell text-muted-foreground",
    toastBorder: "border-l-border",
    confirmBtn: "bg-primary hover:bg-primary/90 text-primary-foreground",
    timerBar: "bg-border",
    inputRing: "focus:ring-border focus:border-border",
  },
};

// ─── Contexts ─────────────────────────────────────────────────────────────────

const DialogCtx = createContext<DialogContextValue | null>(null);
const ToastCtx = createContext<ToastContextValue | null>(null);

// ─── Provider ─────────────────────────────────────────────────────────────────

/**
 * Wrap your root layout (or any subtree) with this provider.
 *
 * @example
 * // app/layout.tsx
 * import SweetProvider from '@/components/SweetProvider'
 * export default function RootLayout({ children }: { children: React.ReactNode }) {
 *   return <html><body><SweetProvider>{children}</SweetProvider></body></html>
 * }
 */
export default function SweetProvider({ children }: { children: ReactNode }) {
  const [dialogs, setDialogs] = useState<FireOptions[]>([]);
  const [toasts, setToasts] = useState<ToastOptions[]>([]);

  const openDialog = useCallback(
    (opts: FireOptions): Promise<boolean | string | undefined> =>
      new Promise((resolve) => {
        setDialogs((prev) => [
          ...prev,
          // Honour a pre-supplied id (used by promise() so it can patch the dialog later)
          { ...opts, id: opts.id ?? Date.now() + Math.random(), resolve },
        ]);
      }),
    [],
  );

  /** Patch an existing dialog in-place without resolving it */
  const updateDialog = useCallback(
    (id: number, patch: Partial<FireOptions>) => {
      setDialogs((prev) =>
        prev.map((d) => (d.id === id ? { ...d, ...patch } : d)),
      );
    },
    [],
  );

  const closeDialogById = useCallback(
    (id: number, value: boolean | string | undefined) => {
      setDialogs((prev) =>
        prev.map((d) => (d.id === id ? { ...d, closing: true } : d)),
      );
      setTimeout(() => {
        setDialogs((prev) => {
          const found = prev.find((d) => d.id === id);
          found?.resolve?.(value);
          return prev.filter((d) => d.id !== id);
        });
      }, 220);
    },
    [],
  );

  const closeDialog = useCallback(
    (id: number, value: boolean | string | undefined) => {
      closeDialogById(id, value);
    },
    [closeDialogById],
  );

  const addToast = useCallback(
    (opts: Omit<ToastOptions, "id" | "leaving">): number => {
      const id = Date.now() + Math.random();
      setToasts((prev) => [...prev, { ...opts, id }]);
      const dur = opts.duration ?? 3500;
      setTimeout(
        () =>
          setToasts((prev) =>
            prev.map((t) => (t.id === id ? { ...t, leaving: true } : t)),
          ),
        dur - 350,
      );
      setTimeout(
        () => setToasts((prev) => prev.filter((t) => t.id !== id)),
        dur,
      );
      return id;
    },
    [],
  );

  const removeToast = useCallback((id: number) => {
    setToasts((prev) =>
      prev.map((t) => (t.id === id ? { ...t, leaving: true } : t)),
    );
    setTimeout(() => setToasts((prev) => prev.filter((t) => t.id !== id)), 350);
  }, []);

  return (
    <DialogCtx.Provider value={{ openDialog, updateDialog, closeDialogById }}>
      <ToastCtx.Provider value={{ addToast, removeToast }}>
        {children}

        {dialogs.map((d) => (
          <DialogModal
            key={d.id}
            opts={d}
            onClose={(v) => closeDialog(d.id!, v)}
          />
        ))}

        <ToastStack toasts={toasts} onDismiss={(id) => removeToast(id)} />
      </ToastCtx.Provider>
    </DialogCtx.Provider>
  );
}

// ─── Animated success checkmark ───────────────────────────────────────────────

function SuccessCheckmark() {
  return (
    <svg viewBox="0 0 52 52" fill="none" className="w-14 h-14">
      <circle
        cx="26"
        cy="26"
        r="25"
        stroke="currentColor"
        strokeWidth="2"
        fill="none"
        className="text-green-500"
      />
      <path
        d="M14 26l9 9 15-15"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="text-green-500"
        style={
          {
            strokeDasharray: 40,
            strokeDashoffset: 0,
            animation: "drawCheck 0.4s ease 0.15s both",
          } as CSSProperties
        }
      />
    </svg>
  );
}

// ─── Loading spinner (for the promise loading state inside the dialog) ────────

function DialogSpinner() {
  return (
    <svg
      viewBox="0 0 52 52"
      fill="none"
      className="w-14 h-14"
      style={{ animation: "spin 0.9s linear infinite" }}
    >
      <circle
        cx="26"
        cy="26"
        r="23"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
        strokeDasharray="72"
        strokeDashoffset="24"
        className="text-gray-400"
      />
    </svg>
  );
}

// ─── Dialog Modal ─────────────────────────────────────────────────────────────

interface DialogModalProps {
  opts: FireOptions;
  onClose: (value: boolean | string | undefined) => void;
}

function DialogModal({ opts, onClose }: DialogModalProps) {
  const {
    type = "default",
    title,
    text,
    icon,
    html,
    confirmButtonText = "OK",
    cancelButtonText = "Cancel",
    showCancelButton = false,
    showConfirmButton = true,
    input,
    inputLabel,
    inputPlaceholder,
    inputValue = "",
    timer,
    closing,
  } = opts;

  const [inputVal, setInputVal] = useState<string>(inputValue);
  const [progress, setProgress] = useState<number>(100);
  const inputRef = useRef<HTMLInputElement & HTMLTextAreaElement>(null);

  const variantKey = (icon ?? type) as string;
  const v = VARIANTS[variantKey] ?? VARIANTS.default;
  const isLoading = variantKey === "loading";
  const showIconArea =
    isLoading || icon != null || (type && type !== "default");

  useEffect(() => {
    if (input && inputRef.current) inputRef.current.focus();
  }, [input]);

  useEffect(() => {
    if (!timer) return;
    const start = Date.now();
    const tick = setInterval(() => {
      const pct = Math.max(0, 100 - ((Date.now() - start) / timer) * 100);
      setProgress(pct);
      if (pct <= 0) {
        clearInterval(tick);
        onClose(undefined);
      }
    }, 50);
    return () => clearInterval(tick);
  }, [timer, onClose]);

  const handleKey = useCallback(
    (e: KeyboardEvent) => {
      // Prevent keyboard dismissal when in loading state
      if (isLoading) return;
      if (e.key === "Enter") onClose(input ? inputVal : true);
      if (e.key === "Escape") onClose(false);
    },
    [isLoading, input, inputVal, onClose],
  );
  useEffect(() => {
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [handleKey]);

  return (
    <div
      className={[
        "fixed inset-0 z-[9999] flex items-center justify-center p-4",
        "transition-all duration-200",
        closing
          ? "bg-black/0 backdrop-blur-none"
          : "bg-black/50 backdrop-blur-sm",
      ].join(" ")}
      // Prevent backdrop click dismissal while loading
      onClick={(e) =>
        !isLoading && e.target === e.currentTarget && onClose(false)
      }
    >
      <div
        className="relative w-full max-w-md bg-background rounded-2xl shadow-2xl overflow-hidden border border-border"
        style={{
          animation: closing
            ? "sweetOut .22s ease forwards"
            : "sweetIn .28s cubic-bezier(.34,1.56,.64,1) forwards",
        }}
      >
        {timer && (
          <div className="absolute top-0 inset-x-0 h-1 bg-muted z-10">
            <div
              className={`h-full rounded-full transition-[width] ${v.timerBar}`}
              style={{ width: `${progress}%`, transitionDuration: "50ms" }}
            />
          </div>
        )}

        {showIconArea && (
          <div
            className={`flex items-center justify-center pt-9 pb-7 ${v.iconArea}`}
          >
            {isLoading ? (
              <DialogSpinner />
            ) : variantKey === "success" ? (
              <SuccessCheckmark />
            ) : (
              <i className={`${v.iconClass} text-5xl`} />
            )}
          </div>
        )}

        <div className="px-8 pt-7 pb-2 text-center">
          {title && (
            <h2 className="text-[1.35rem] font-bold text-foreground leading-snug tracking-tight mb-2">
              {title}
            </h2>
          )}
          {text && (
            <p className="text-sm text-muted-foreground leading-relaxed">{text}</p>
          )}
          {html && (
            <div
              className="text-sm text-muted-foreground leading-relaxed"
              dangerouslySetInnerHTML={{ __html: html }}
            />
          )}

          {input && (
            <div className="mt-5 text-left">
              {inputLabel && (
                <label className="block text-xs font-semibold text-muted-foreground mb-1.5 uppercase tracking-wide">
                  {inputLabel}
                </label>
              )}
              {input === "textarea" ? (
                <textarea
                  ref={inputRef as React.RefObject<HTMLTextAreaElement>}
                  value={inputVal}
                  onChange={(e) => setInputVal(e.target.value)}
                  placeholder={inputPlaceholder}
                  rows={4}
                  className={[
                    "w-full px-3.5 py-2.5 rounded-lg border border-border",
                    "text-sm text-foreground bg-muted resize-y outline-none",
                    "ring-2 ring-transparent transition-all",
                    "focus:bg-background focus:border-transparent",
                    v.inputRing,
                  ].join(" ")}
                />
              ) : (
                <input
                  ref={inputRef as React.RefObject<HTMLInputElement>}
                  type={input}
                  value={inputVal}
                  onChange={(e) => setInputVal(e.target.value)}
                  placeholder={inputPlaceholder}
                  className={[
                    "w-full px-3.5 py-2.5 rounded-lg border border-border",
                    "text-sm text-foreground bg-muted outline-none",
                    "ring-2 ring-transparent transition-all",
                    "focus:bg-background focus:border-transparent",
                    v.inputRing,
                  ].join(" ")}
                />
              )}
            </div>
          )}
        </div>

        {/* Hide buttons while loading — dialog is non-interactive */}
        {!isLoading && (
          <div className="flex gap-2.5 px-8 pt-5 pb-7">
            {showCancelButton && (
              <button
                type="button"
                onClick={() => onClose(false)}
                className="flex-1 py-2.5 px-5 rounded-lg border border-border bg-background
                  text-sm font-semibold text-muted-foreground cursor-pointer
                  hover:bg-muted hover:text-foreground transition-all duration-150"
              >
                {cancelButtonText}
              </button>
            )}
            {showConfirmButton && (
              <button
                type="button"
                onClick={() => onClose(input ? inputVal : true)}
                className={[
                  "flex-1 py-2.5 px-5 rounded-lg text-sm font-semibold text-white",
                  "shadow-lg cursor-pointer transition-all duration-150",
                  "hover:-translate-y-px active:translate-y-0",
                  v.confirmBtn,
                ].join(" ")}
              >
                {confirmButtonText}
              </button>
            )}
          </div>
        )}

        {/* Subtle bottom padding when loading (no button row) */}
        {isLoading && <div className="pb-7" />}
      </div>
    </div>
  );
}

// ─── Toast Stack ──────────────────────────────────────────────────────────────

interface ToastStackProps {
  toasts: ToastOptions[];
  onDismiss: (id: number) => void;
}

function ToastStack({ toasts, onDismiss }: ToastStackProps) {
  return (
    <div className="fixed bottom-5 right-5 z-[10000] flex flex-col gap-2 w-full max-w-sm pointer-events-none">
      {toasts.map((t) => {
        const variantKey = (t.icon ?? t.type ?? "default") as string;
        const v = VARIANTS[variantKey] ?? VARIANTS.default;

        return (
          <div
            key={t.id}
            onClick={() => onDismiss(t.id!)}
            className={[
              "pointer-events-auto flex items-start gap-3 bg-background",
              "rounded-xl p-4 shadow-xl border border-border border-l-4 cursor-pointer",
              v.toastBorder,
            ].join(" ")}
            style={{
              animation: t.leaving
                ? "toastOut .3s ease forwards"
                : "toastIn .3s cubic-bezier(.34,1.4,.64,1) forwards",
            }}
          >
            <i className={`${v.toastIcon} text-xl mt-0.5 flex-shrink-0`} />

            <div className="flex-1 min-w-0">
              {t.title && (
                <p className="text-sm font-bold text-foreground leading-tight">
                  {t.title}
                </p>
              )}
              {t.text && (
                <p className="text-xs text-muted-foreground mt-0.5 leading-relaxed">
                  {t.text}
                </p>
              )}
            </div>

            <button
              type="button"
              aria-label="Dismiss"
              onClick={(e) => {
                e.stopPropagation();
                onDismiss(t.id!);
              }}
              className="text-muted-foreground hover:text-foreground transition-colors flex-shrink-0 cursor-pointer"
            >
              <i className="bx bx-x text-lg" />
            </button>
          </div>
        );
      })}
    </div>
  );
}

// ─── useSweet hook ────────────────────────────────────────────────────────────

/**
 * Access all dialog and toast methods anywhere inside <SweetProvider>.
 *
 * @example
 * const swal = useSweet()
 * const ok = await swal.confirm('Delete?', 'This is permanent.')
 * if (ok) doDelete()
 */
export function useSweet(): SweetHook {
  const dialogCtx = useContext(DialogCtx);
  const toastCtx = useContext(ToastCtx);

  if (!dialogCtx || !toastCtx) {
    throw new Error(
      "`useSweet` must be used inside <SweetProvider>. " +
        "Make sure you have wrapped your layout with it.",
    );
  }

  const { openDialog, updateDialog, closeDialogById } = dialogCtx;
  const { addToast, removeToast } = toastCtx;

  return {
    fire: (opts) => openDialog(opts),

    alert: (title, text, icon = "info") => openDialog({ title, text, icon }),

    confirm: (title, text, icon = "question") =>
      openDialog({
        title,
        text,
        icon,
        showCancelButton: true,
        confirmButtonText: "Yes",
        cancelButtonText: "Cancel",
      }),

    prompt: (title, inputLabel, inputPlaceholder = "") =>
      openDialog({
        title,
        icon: "info",
        input: "text",
        inputLabel,
        inputPlaceholder,
        showCancelButton: true,
        confirmButtonText: "Submit",
      }),

    success: (title, text, opts = {}) =>
      openDialog({ title, text, icon: "success", ...opts }),

    error: (title, text, opts = {}) =>
      openDialog({ title, text, icon: "error", ...opts }),

    warning: (title, text, opts = {}) =>
      openDialog({
        title,
        text,
        icon: "warning",
        showCancelButton: true,
        ...opts,
      }),

    toast: (title, text, icon = "info", duration = 3500) =>
      addToast({ title, text, icon, duration }),

    // ── promise ─────────────────────────────────────────────────────────────
    promise<T>(promise: Promise<T>, opts: PromiseDialogOptions<T>): Promise<T> {
      const { loading, success, error, duration = 2000 } = opts;

      // 1. Generate the id here so we can reference it for patching later.
      //    openDialog honours a pre-supplied id (see provider above).
      const id = Date.now() + Math.random();

      // 2. Open a non-dismissible loading dialog.
      openDialog({
        id,
        title: loading.title,
        text: loading.text,
        icon: "loading",
        showConfirmButton: false,
        showCancelButton: false,
      });

      // 3. React to the promise outcome.
      promise.then(
        (data) => {
          const msg = typeof success === "function" ? success(data) : success;
          updateDialog(id, {
            icon: "success",
            title: msg.title,
            text: msg.text,
            showConfirmButton: false,
          });
          setTimeout(() => closeDialogById(id, true), duration);
        },
        (err) => {
          const msg = typeof error === "function" ? error(err) : error;
          updateDialog(id, {
            icon: "error",
            title: msg.title,
            text: msg.text,
            showConfirmButton: false,
          });
          setTimeout(() => closeDialogById(id, false), duration);
        },
      );

      // Always return the original promise so callers can still await it.
      return promise;
    },
  };
}
