import { useEffect, useRef, useState } from "react";
import { MdOutlineKeyboardArrowDown } from "react-icons/md";
import Sub from "../../module/Submenu/submenu";
import { NavLinks } from "../../../../Data";

export default function Navigations() {
  const [active, setActive] = useState("#home");
  const [dropOpen, setDropOpen] = useState(false);
  const dropRef = useRef();
  useEffect(() => {
    const onClick = (e) => {
      if (dropRef.current && !dropRef.current.contains(e.target))
        setDropOpen(false);
    };
    const onKey = (e) => {
      if (e.key === "Escape") setDropOpen(false);
    };
    document.addEventListener("mousedown", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, []);
  const linkClass = (href) =>
    `transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-brand ${
      active === href ? "text-brand" : "text-white hover:text-brand"
    }`;
  return (
    <nav
      aria-label="ناوبری اصلی"
      className="hidden font-parastoo text-base md:block"
    >
      <ul className="flex h-full items-center gap-7 px-4 py-2">
        {NavLinks.map((link) => (
          <li key={link.href}>
            <a
              href={link.href}
              aria-current={active === link.href ? "page" : undefined}
              onClick={() => setActive(link.href)}
              className={linkClass(link.href)}
            >
              {link.label}
            </a>
          </li>
        ))}
        <li
          ref={dropRef}
          className="relative"
          onMouseEnter={() => setDropOpen(true)}
          onMouseLeave={() => setDropOpen(false)}
        >
          <button
            type="button"
            aria-haspopup="true"
            aria-expanded={dropOpen}
            onClick={() => setDropOpen((v) => !v)}
            className="flex items-center gap-1 text-white transition-colors duration-300 hover:text-brand focus-visible:outline-2 focus-visible:outline-brand"
          >
            لیست کشویی
            <MdOutlineKeyboardArrowDown
              aria-hidden="true"
              className={`size-5 transition-transform duration-300 ${dropOpen ? "rotate-180" : ""}`}
            />
          </button>
          <Sub open={dropOpen} onNavigate={() => setDropOpen(false)} />
        </li>
        <li>
          <a
            href="#contact"
            aria-current={active === "#contact" ? "page" : undefined}
            onClick={() => setActive("#contact")}
            className={linkClass("#contact")}
          >
            تماس با ما
          </a>
        </li>
      </ul>
    </nav>
  );
}
