import { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import { RxHamburgerMenu } from "react-icons/rx";
import { IoMdClose } from "react-icons/io";
import { NavMobile } from "../../../../Data";

export default function MobileResponsive() {
  const [isOpen, setIsOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && setIsOpen(false);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [isOpen]);
  return (
    <>
      <button
        type="button"
        aria-label={isOpen ? "بستن منو" : "باز کردن منو"}
        aria-expanded={isOpen}
        aria-controls="mobile-menu"
        onClick={() => setIsOpen((v) => !v)}
        className="inline-flex size-11 items-center justify-center rounded-md text-white transition-colors hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-brand"
      >
        <RxHamburgerMenu aria-hidden="true" className="size-6" />
      </button>
      {mounted &&
        createPortal(
          <>
            <div
              aria-hidden={!isOpen}
              onClick={() => setIsOpen(false)}
              className={`fixed inset-0 z-40 bg-black/60 transition-opacity duration-300 md:hidden ${
                isOpen ? "opacity-100" : "pointer-events-none opacity-0"
              }`}
            />
            <div
              id="mobile-menu"
              role="dialog"
              aria-modal="true"
              aria-label="منوی موبایل"
              className={`fixed bottom-0 right-0 top-0 z-50 flex w-72 max-w-[85vw] flex-col bg-white shadow-2xl transition-transform duration-300 md:hidden ${
                isOpen ? "translate-x-0" : "translate-x-full"
              }`}
            >
              <div className="flex items-center justify-between border-b p-4">
                <span className="text-lg font-bold text-gray-900">Kasuka</span>
                <button
                  type="button"
                  aria-label="بستن منو"
                  onClick={() => setIsOpen(false)}
                  className="inline-flex size-10 items-center justify-center rounded-md text-gray-700 transition-colors hover:bg-gray-100 focus-visible:outline-2 focus-visible:outline-brand"
                >
                  <IoMdClose aria-hidden="true" className="size-5" />
                </button>
              </div>
              <nav
                aria-label="ناوبری موبایل"
                className="flex-1 overflow-y-auto p-2"
              >
                {NavMobile.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setIsOpen(false)}
                    className="block rounded-md px-3 py-3 text-gray-900 transition-colors hover:bg-brand hover:text-black focus-visible:outline-2 focus-visible:outline-brand"
                  >
                    {link.label}
                  </a>
                ))}
              </nav>
            </div>
          </>,
          document.body,
        )}
    </>
  );
}
