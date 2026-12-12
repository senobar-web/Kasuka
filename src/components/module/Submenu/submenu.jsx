import { useEffect, useState } from "react";
import { RiArrowLeftSLine } from "react-icons/ri";
import Subnest from "../../module/Nest/Nestsub";

export default function Sub({ open, onNavigate }) {
  const [nestOpen, setNestOpen] = useState(false);
  useEffect(() => {
    if (!open) setNestOpen(false);
  }, [open]);
  const itemLink =
    "block px-4 py-3 text-sm text-gray-800 transition-colors hover:bg-brand hover:text-black focus-visible:bg-brand focus-visible:text-black focus-visible:outline-none";

  return (
    <ul
      aria-hidden={!open}
      className={`absolute right-0 top-[calc(100%+12px)] z-50 w-52 rounded-lg bg-white py-2 shadow-xl ring-1 ring-black/10 transition-all duration-200 ${
        open
          ? "visible translate-y-0 opacity-100"
          : "invisible -translate-y-1 opacity-0"
      }`}
    >
      <li>
        <a
          href="#dropdown-1"
          tabIndex={open ? 0 : -1}
          onClick={onNavigate}
          className={itemLink}
        >
          لیست کشویی ۱
        </a>
      </li>
      <li
        className="relative"
        onMouseEnter={() => open && setNestOpen(true)}
        onMouseLeave={() => setNestOpen(false)}
      >
        <button
          type="button"
          aria-haspopup="true"
          aria-expanded={nestOpen}
          tabIndex={open ? 0 : -1}
          onClick={() => setNestOpen((v) => !v)}
          className="flex w-full items-center justify-between gap-4 px-4 py-3 text-sm text-gray-800 transition-colors hover:bg-brand hover:text-black focus-visible:bg-brand focus-visible:outline-none"
        >
          لیست کشویی عمیق
          <RiArrowLeftSLine aria-hidden="true" className="size-5 shrink-0" />
        </button>
        <Subnest open={open && nestOpen} onNavigate={onNavigate} />
      </li>

      <li>
        <a
          href="#dropdown-2"
          tabIndex={open ? 0 : -1}
          onClick={onNavigate}
          className={itemLink}
        >
          لیست کشویی ۲
        </a>
      </li>
      <li>
        <a
          href="#dropdown-3"
          tabIndex={open ? 0 : -1}
          onClick={onNavigate}
          className={itemLink}
        >
          لیست کشویی ۳
        </a>
      </li>
      <li>
        <a
          href="#dropdown-4"
          tabIndex={open ? 0 : -1}
          onClick={onNavigate}
          className={itemLink}
        >
          لیست کشویی ۴
        </a>
      </li>
    </ul>
  );
}
