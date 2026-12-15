import { useRef, useEffect, type ReactNode } from "react";
export default function Modal({
  children,
  close,
  title,
  palette = false,
}: {
  children: ReactNode;
  close: () => void;
  title: string;
  palette?: boolean;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const el = ref.current!;
    el.showModal();
    el.querySelector<HTMLElement>("input,textarea")?.focus();
    return () => el.close();
  }, []);
  return (
    <dialog
      ref={ref}
      className={palette ? "palette" : "drawer"}
      aria-label={title}
      onCancel={close}
      onClick={(e) => {
        if (e.target === ref.current) close();
      }}
    >
      <div className="inside">
        <div className="modalTitle">
          <h2>{title}</h2>
          <button className="key" onClick={close} aria-label="Close">
            Esc ×
          </button>
        </div>
        {children}
      </div>
    </dialog>
  );
}
