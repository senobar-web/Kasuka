import Boxheader from "../../module/boxheader/Box";
import { BannerItem } from "../../../../Data";

export default function Banner() {
  return (
    <section
      aria-labelledby="banner-title"
      className="relative isolate bg-black bg-cover bg-center bg-no-repeat "
      style={{ backgroundImage: "url('/images/header-bg.jpg')" }}
      id="home"
    >
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-black/70" />
      <div
        className="mx-auto max-w-screen-xl px-4 py-20 text-center text-white sm:px-6 sm:py-24 lg:py-32"
        data-aos="fade-up"
      >
        <h1
          id="banner-title"
          className="text-2xl font-extrabold leading-[2] sm:text-3xl sm:leading-[2] md:text-4xl md:leading-[1.9]"
        >
          راه حل های قدرتمند دیجیتال با
          <span className="mt-1 block text-brand">Kasuka</span>
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-base text-white/80 sm:text-lg md:text-xl ">
          ما تیمی از بازاریابان با استعداد دیجیتال هستیم
        </p>
        <ul
          className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-6 lg:grid-cols-5"
          data-aos="zoom-in"
          data-aos-delay="250"
        >
          {BannerItem.map((item) => (
            <Boxheader {...item} key={item.id} />
          ))}
        </ul>
      </div>
    </section>
  );
}
