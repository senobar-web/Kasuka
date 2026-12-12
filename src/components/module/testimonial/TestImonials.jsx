export default function Testimonials({ name, img, job, about }) {
  return (
    <div className="mx-auto flex w-[90%] max-w-2xl items-center justify-center text-center text-white  ">
      <div
        className="flex flex-col items-center font-parastoo"
        data-aos="fade-up"
        data-aos-delay="100"
      >
        <img
          src={img}
          alt={name}
          width={100}
          height={100}
          loading="lazy"
          className="h-[100px] w-[100px] rounded-full border-8 border-solid border-white/15 object-cover"
        />
        <h3 className="mt-2.5 mb-1 text-lg font-bold md:mb-2 md:text-xl ">
          {name}{" "}
        </h3>
        <p className="mb-2 block text-sm text-white/70 md:mb-4">{job}</p>
        <p className="text-sm leading-7 md:text-base md:leading-8 ">{about}</p>
      </div>
    </div>
  );
}
