import { NavLink } from "react-router-dom";

export default function Breadcrumb({ title, links = [] }) {
  const current = title ?? links[links.length - 1]?.title;
  return (
      <nav className=" bg-gray-200 py-5  mt-[72px]" aria-label="مسیر صفحه">
        <div className="container">
          <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between ">
            {current && (
              <h1 className="font-parastoo text-xl font-bold text-neutral-900 md:text-2xl">
                {current}
              </h1>
            )}
            <ol className="flex flex-wrap items-center gap-x-2 gap-y-1 font-parastoo text-sm">
              {links.map((link, index) => {
                const isLast = index === links.length - 1;
                return (
                  <li
                    key={link.id ?? link.to}
                    className="flex items-center gap-2"
                  >
                    {index > 0 && (
                      <span aria-hidden="true" className=" text-neutral-400">
                        /
                      </span>
                    )}
                    {isLast ? (
                      <span
                        aria-current="page"
                        className="font-medium text-neutral-900"
                      >
                        {link.title}
                      </span>
                    ) : (
                      <NavLink
                        to={link.to}
                        className="text-neutral-500 transition hover:text-brand-dark"
                      >
                        {link.title}
                      </NavLink>
                    )}
                  </li>
                );
              })}
            </ol>
          </div>
        </div>
      </nav>
  );
}
