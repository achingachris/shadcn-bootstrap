export const toastVariants = {
  default: "",
  success: "toast-success",
  info: "toast-info",
  warning: "toast-warning",
  error: "toast-danger",
} as const;

export type ToastVariant = keyof typeof toastVariants;
export type ToasterPosition = "top-left" | "top-center" | "top-right" | "bottom-left" | "bottom-center" | "bottom-right" | "static";
