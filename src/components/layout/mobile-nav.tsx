"use client";

import { Menu, X } from "lucide-react";
import { useRef } from "react";
import { Modal } from "@/components/ui/modal";
import { NavLinks } from "./nav-links";

/** The menu on small screens, in a modal that slides in from the right. */
export function MobileNav({
  labels,
}: {
  labels: { open: string; close: string; menu: string; nav: string };
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const close = () => dialogRef.current?.close();

  return (
    <div className="lg:hidden">
      <button
        type="button"
        onClick={() => dialogRef.current?.showModal()}
        className="grid size-10 place-items-center rounded-full text-muted hover:bg-ink/5 hover:text-ink"
        aria-label={labels.open}
        title={labels.open}
        aria-haspopup="dialog"
      >
        <Menu aria-hidden size={20} />
      </button>
      <Modal
        ref={dialogRef}
        aria-label={labels.menu}
        className="mt-0 mr-0 ml-auto h-dvh max-h-none w-[min(20rem,85vw)] bg-surface p-5 text-ink shadow-2xl backdrop:bg-ink/30 backdrop:backdrop-blur-sm open:animate-[slide-in_200ms_ease-out] motion-reduce:open:animate-none"
      >
        <div className="flex justify-end">
          <button
            type="button"
            onClick={close}
            className="grid size-10 place-items-center rounded-full text-muted hover:bg-ink/5 hover:text-ink"
            aria-label={labels.close}
            title={labels.close}
          >
            <X aria-hidden size={20} />
          </button>
        </div>
        <nav aria-label={labels.nav} className="mt-4">
          <NavLinks className="flex flex-col gap-1 text-lg" onNavigate={close} menu />
        </nav>
      </Modal>
    </div>
  );
}
