"use client";

import { cloneElement, useId, useRef } from "react";
const dialogClass =
  "fixed inset-y-0 m-0 h-dvh max-h-dvh w-full max-w-sm border-line bg-surface p-0 text-ink shadow-overlay transition-transform duration-200 ease-out backdrop:bg-ink/40 motion-reduce:transition-none";
const sides = {
  right: "right-0 left-auto border-l starting:open:translate-x-full",
  left: "right-auto left-0 border-r starting:open:-translate-x-full",
};
const panel = "flex h-full flex-col gap-4 p-6";
const header = "flex items-start justify-between gap-4";
const titleClass = "text-lg font-semibold text-ink";
const body = "flex-1 overflow-y-auto overscroll-contain text-sm text-muted";
const footerClass = "flex flex-wrap justify-end gap-2";
const close =
  "inline-flex size-8 shrink-0 items-center justify-center rounded-md text-muted transition-colors duration-150 ease-out hover:bg-subtle hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary motion-reduce:transition-none";
const cx = (...c) => c.filter(Boolean).join(" ");
export function Drawer({
  title,
  side = "right",
  closeLabel = "Close",
  trigger,
  footer,
  id,
  className,
  children,
  onClose,
  onClick,
  ...props
}) {
  const generatedId = useId();
  const dialogId = id ?? generatedId;
  const dialogRef = useRef(null);
  const handleClick = (event) => {
    if (event.target === event.currentTarget) dialogRef.current?.close();
    onClick?.(event);
  };
  return (
    <div className="contents">
      {trigger &&
        cloneElement(trigger, {
          onClick: (event) => {
            trigger.props.onClick?.(event);
            if (!event.defaultPrevented) dialogRef.current?.showModal();
          },
        })}
      <dialog
        ref={dialogRef}
        id={dialogId}
        aria-labelledby={`${dialogId}-title`}
        className={cx(dialogClass, sides[side], className)}
        onClose={onClose}
        onClick={handleClick}
        {...props}
      >
        <div className={panel}>
          <div className={header}>
            <h2 id={`${dialogId}-title`} className={titleClass}>
              {title}
            </h2>
            <form method="dialog">
              <button type="submit" className={close} aria-label={closeLabel}>
                <svg
                  className="size-4"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M18 6 6 18M6 6l12 12" />
                </svg>
              </button>
            </form>
          </div>
          <div className={body}>{children}</div>
          {footer && (
            <form method="dialog" className={footerClass}>
              {footer}
            </form>
          )}
        </div>
      </dialog>
    </div>
  );
}
