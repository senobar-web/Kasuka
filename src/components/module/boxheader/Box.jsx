export default function Boxheader({ icon, title }) {
  return (
    <a
      href="#"
      className="group flex h-full w-full flex-col items-center justify-center gap-3 rounded-lg border border-white/30  p-6 text-center  transition-all duration-300 hover:-translate-y-1 hover:border-brand focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand"
    >
      <span aria-hidden="true" className="text-3xl text-brand">
        {icon}
      </span>
      <h3 className="text-base font-semibold leading-7 text-white transition-colors group-hover:text-brand">
        {title}
      </h3>
    </a>
  );
}
