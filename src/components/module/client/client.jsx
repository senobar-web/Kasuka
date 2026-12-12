export default function Logo({ img }) {
  return (
    <img
      src={img}
      alt="client"
      className="h-12 w-24 object-contain grayscale transition duration-300 hover:grayscale-0 md:w-[116px] md:h-16 cursor-pointer"
      loading="lazy"
    />
  );
}
