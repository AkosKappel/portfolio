import type { ComponentProps } from "react";

/**
 * A native <dialog> opened with showModal(): the browser traps focus, closes it on Esc and gives
 * focus back to the element that opened it. A click on the backdrop closes it too.
 */
export function Modal({ onClick, ...props }: ComponentProps<"dialog">) {
  return (
    // biome-ignore lint/a11y/useKeyWithClickEvents: backdrop click is a mouse shortcut; Esc already closes a modal dialog
    <dialog
      {...props}
      onClick={(event) => {
        // The dialog itself is the target only outside its content, on the backdrop.
        if (event.target === event.currentTarget) event.currentTarget.close();
        onClick?.(event);
      }}
    />
  );
}
