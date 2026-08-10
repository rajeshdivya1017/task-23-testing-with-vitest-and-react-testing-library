import { useState } from "react";
import type { ToastMessage } from "../types";

export default function useToast() {
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const removeToast = (id: number) => {
    setToasts((prev) =>
      prev.filter((toast) => toast.id !== id)
    );
  };

  const showToast = (
    text: string,
    type: "success" | "error"
  ) => {
    const toast: ToastMessage = {
      id: Date.now(),
      text,
      type,
    };

    setToasts((prev) => [...prev, toast]);

    setTimeout(() => {
      removeToast(toast.id);
    }, 3000);
  };

  return {
    toasts,
    showToast,
    removeToast,
  };
}