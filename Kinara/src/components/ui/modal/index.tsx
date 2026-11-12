"use client";
import React, { useRef, useEffect } from "react";
import { createPortal } from "react-dom";

const modalHistoryStack: string[] = [];

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  className?: string;
  children: React.ReactNode;
  showCloseButton?: boolean;
  isFullscreen?: boolean;
  historyBack?: boolean;
}

export const Modal: React.FC<ModalProps> = ({
  isOpen,
  onClose,
  children,
  className,
  showCloseButton = true,
  isFullscreen = false,
  historyBack = true,
}) => {
  const modalRef = useRef<HTMLDivElement>(null);
  const onCloseRef = useRef(onClose);
  useEffect(() => { onCloseRef.current = onClose; }, [onClose]);

  // Satu entri untuk popup lokal; popup berbasis URL sudah punya riwayat sendiri.
  useEffect(() => {
    if (!isOpen || !historyBack) return;
    const token = crypto.randomUUID();
    const url = window.location.href;
    let registered = false;
    const handleBack = () => {
      if (modalHistoryStack.at(-1) !== token) return;
      if (window.history.state?.modalToken === token) return;
      modalHistoryStack.pop();
      onCloseRef.current();
    };
    // Ditunda agar setup/cleanup Strict Mode tidak menambah entri ganda.
    const timer = window.setTimeout(() => {
      window.history.pushState({ ...window.history.state, modalToken: token }, "", url);
      modalHistoryStack.push(token);
      registered = true;
      window.addEventListener("popstate", handleBack);
    }, 0);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("popstate", handleBack);
      if (!registered) return;
      const index = modalHistoryStack.indexOf(token);
      if (index >= 0) modalHistoryStack.splice(index, 1);
      if (window.location.href === url && window.history.state?.modalToken === token) {
        window.history.back();
      }
    };
  }, [isOpen, historyBack]);

  useEffect(() => {
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    if (isOpen) document.addEventListener("keydown", handleEscape);
    return () => document.removeEventListener("keydown", handleEscape);
  }, [isOpen, onClose]);

  // Kunci scroll halaman. Lebar scrollbar yang hilang diganti padding supaya
  // halaman di belakang tidak melompat ke kanan saat popup dibuka/ditutup.
  useEffect(() => {
    if (!isOpen) return;
    const lebarScrollbar = window.innerWidth - document.documentElement.clientWidth;
    document.body.style.overflow = "hidden";
    if (lebarScrollbar > 0) document.body.style.paddingRight = `${lebarScrollbar}px`;
    return () => {
      document.body.style.overflow = "";
      document.body.style.paddingRight = "";
    };
  }, [isOpen]);

  if (!isOpen || typeof document === "undefined") return null;

  const contentClasses = isFullscreen
    ? "w-full h-full"
    : "relative w-full rounded-3xl bg-(--surface-card) max-h-[calc(100vh-2rem)] flex flex-col";

  return createPortal(
    <div className="fixed inset-0 z-99999 flex items-center justify-center overflow-y-auto p-4 modal sm:p-6">
      {!isFullscreen && (
        <div
          className="modal-latar fixed inset-0 h-full w-full bg-gray-900/55"
          onClick={onClose}
        />
      )}
      <div
        ref={modalRef}
        className={`${contentClasses} ${isFullscreen ? "" : "modal-isi"} ${className ?? ""}`}
        onClick={(e) => e.stopPropagation()}
      >
        {showCloseButton && (
          <button
            onClick={onClose}
            className="absolute right-3 top-3 z-999 flex h-9.5 w-9.5 items-center justify-center rounded-full bg-(--surface-muted) text-(--text-caption) transition-colors hover:text-(--text-heading) sm:right-5 sm:top-5"
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path
                fillRule="evenodd"
                clipRule="evenodd"
                d="M6.04289 16.5413C5.65237 16.9318 5.65237 17.565 6.04289 17.9555C6.43342 18.346 7.06658 18.346 7.45711 17.9555L11.9987 13.4139L16.5408 17.956C16.9313 18.3466 17.5645 18.3466 17.955 17.956C18.3455 17.5655 18.3455 16.9323 17.955 16.5418L13.4129 11.9997L17.955 7.4576C18.3455 7.06707 18.3455 6.43391 17.955 6.04338C17.5645 5.65286 16.9313 5.65286 16.5408 6.04338L11.9987 10.5855L7.45711 6.0439C7.06658 5.65338 6.43342 5.65338 6.04289 6.0439C5.65237 6.43442 5.65237 7.06759 6.04289 7.45811L10.5845 11.9997L6.04289 16.5413Z"
                fill="currentColor"
              />
            </svg>
          </button>
        )}
        {/* Scroll area: vertikal + horizontal */}
        <div className={isFullscreen ? "h-full overflow-auto" : "overflow-auto custom-scrollbar"}>
          {children}
        </div>
      </div>
    </div>,
    document.body
  );
};

/**
 * ModalDialog — wrapper konvensi dengan header / body / footer.
 * Body otomatis scroll (vertikal & horizontal) saat konten besar.
 */
interface ModalDialogProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  description?: string;
  footer?: React.ReactNode;
  children: React.ReactNode;
  size?: "sm" | "md" | "lg" | "xl";
  historyBack?: boolean;
}

const sizeMap = {
  sm: "max-w-md",
  md: "max-w-lg",
  lg: "max-w-2xl",
  xl: "max-w-4xl",
};

export const ModalDialog: React.FC<ModalDialogProps> = ({
  isOpen,
  onClose,
  title,
  description,
  footer,
  children,
  size = "md",
  historyBack = true,
}) => {
  return (
    <Modal isOpen={isOpen} onClose={onClose} historyBack={historyBack} className={sizeMap[size]}>
      <div className="flex max-h-[calc(100vh-2rem)] flex-col">
        {(title || description) && (
          <div className="shrink-0 border-b border-(--border-light) px-6 py-4 pr-14">
            {title && <h3 className="text-lg font-semibold text-(--text-heading)">{title}</h3>}
            {description && <p className="mt-1 text-sm text-(--text-caption)">{description}</p>}
          </div>
        )}
        <div className="flex-1 overflow-auto custom-scrollbar px-6 py-5">{children}</div>
        {footer && (
          <div className="shrink-0 border-t border-(--border-light) px-6 py-4">{footer}</div>
        )}
      </div>
    </Modal>
  );
};
