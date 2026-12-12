import { NestLinks } from "../../../../Data";
export default function Subnest({ open, onNavigate }) {
  return (
    <ul
      aria-hidden={!open}
      aria-label="زیرمنوی عمیق"
      className={`absolute right-[calc(100%+8px)] top-0 z-50 w-52 rounded-lg bg-white py-2 shadow-xl ring-1 ring-black/10 transition-all duration-200 ${
        open
          ? "visible translate-x-0 opacity-100"
          : "invisible translate-x-2 opacity-0"
      }`}
    >
      {NestLinks.map((link) => (
        <li key={link.href}>
          <a
            href={link.href}
            tabIndex={open ? 0 : -1}
            onClick={onNavigate}
            className="block whitespace-nowrap px-4 py-3 text-sm text-gray-800 transition-colors hover:bg-brand hover:text-black focus-visible:bg-brand focus-visible:text-black focus-visible:outline-none"
          >
            {link.label}
          </a>
        </li>
      ))}
    </ul>
  );
}
