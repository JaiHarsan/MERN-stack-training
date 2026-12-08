import React, { createContext, useCallback, useContext, useState } from "react";
import { IconAlertTriangle, IconCheckCircle, IconInfo, IconX } from "./Icons";

const ToastContext = createContext(null);

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);

  const removeToast = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const showToast = useCallback(
    (message, type = "info", duration = 4000) => {
      const id = Date.now() + Math.random();
      setToasts((prev) => [...prev, { id, message, type }]);
      if (duration > 0) {
        setTimeout(() => {
          removeToast(id);
        }, duration);
      }
    },
    [removeToast]
  );

  const styles = {
    success: {
      wrapper: "bg-white border-emerald-200 text-slate-900",
      icon: <IconCheckCircle className="w-5 h-5 text-emerald-600 shrink-0" />,
    },
    error: {
      wrapper: "bg-white border-rose-200 text-slate-900",
      icon: <IconAlertTriangle className="w-5 h-5 text-rose-600 shrink-0" />,
    },
    info: {
      wrapper: "bg-white border-indigo-200 text-slate-900",
      icon: <IconInfo className="w-5 h-5 text-indigo-600 shrink-0" />,
    },
  };

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}
      <div
        aria-live="polite"
        className="fixed bottom-4 right-4 z-50 flex flex-col gap-2.5 max-w-sm w-[calc(100vw-2rem)] pointer-events-none"
      >
        {toasts.map((toast) => {
          const style = styles[toast.type] || styles.info;
          return (
            <div
              key={toast.id}
              className={`pointer-events-auto flex items-start gap-3 rounded-xl border px-4 py-3 shadow-lg shadow-slate-900/5 transition-all ${style.wrapper}`}
            >
              <div className="mt-0.5">{style.icon}</div>
              <p className="text-sm font-medium leading-snug flex-1">
                {toast.message}
              </p>
              <button
                type="button"
                onClick={() => removeToast(toast.id)}
                className="text-slate-400 hover:text-slate-600 rounded p-0.5 transition-colors"
                aria-label="Dismiss notification"
              >
                <IconX className="w-4 h-4" />
              </button>
            </div>
          );
        })}
      </div>
    </ToastContext.Provider>
  );
}

export function useToast() {
  const ctx = useContext(ToastContext);
  if (!ctx) {
    return {
      showToast: (msg) => console.log(msg),
    };
  }
  return ctx;
}
