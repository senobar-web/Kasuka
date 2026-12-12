export default function Title({ title, text }) {
  return (
    <div className="mb-10 font-parastoo">
      <p className="relative mb-1 pb-1 text-sm text-gray-400 after:absolute after:top-1/2 after:ms-2.5 after:inline-block after:h-px after:w-[120px] after:bg-brand-light after:content-['']">
        {title}
      </p>
      <h2 className="text-xl md:text-2xl lg:text-4xl ">{text}</h2>
    </div>
  );
}
