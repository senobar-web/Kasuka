import Navigations from "../../module/Navigation/Nav";
import MobileResponsive from "../mobile/Mobile";
import { Link } from "react-router-dom";

export default function Header() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 bg-black/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-screen-xl items-center justify-between px-4 sm:px-6 md:h-20">
        <Link
          to="/"
          className="flex items-center gap-2 text-2xl font-bold text-white"
        >
          <img
            src="/images/logo.png"
            alt="لوگوی Kasuka"
            width={40}
            height={40}
            className="size-10 object-contain"
          />
          <span>Kasuka</span>
        </Link>

        <div className="hidden md:block">
          <Navigations />
        </div>

        <Link
          to="/start"
          className="hidden rounded-md border-2 border-brand px-5 py-1.5 text-sm text-white transition-colors duration-300 hover:bg-brand hover:text-black focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand md:inline-block"
        >
          شروع
        </Link>

        <div className="md:hidden">
          <MobileResponsive />
        </div>
      </div>
    </header>
  );
}
