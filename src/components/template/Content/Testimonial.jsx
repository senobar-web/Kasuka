import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import { TestimonialImg } from "../../../../Data";
import { Pagination, Autoplay, A11y } from "swiper/modules";
import Testimonials from "../../module/testimonial/TestImonials";

export default function Testimonial() {
  return (
    <section
      aria-label="نظرات مشتریان"
      className="testimonial testimg  mt-14 relative bg-cover bg-center  before:absolute before:content-[''] before:bg-black/70 before:inset-0   "
    >
      <div
        className="container relative z-[1] mx-auto flex min-h-[380px] items-center px-4 py-12 md:min-h-[460px] "
        data-aos="zoom-in"
      >
        <Swiper
          className="testimonial-swiper w-full"
          modules={[Pagination, Autoplay, A11y]}
          loop={true}
          autoplay={{
            disableOnInteraction: false,
            pauseOnMouseEnter: true,
            delay: 5000,
          }}
          pagination={{
            clickable: true,
          }}
          spaceBetween={30}
          slidesPerView={1}
          speed={600}
        >
          {TestimonialImg.map((test) => (
            <SwiperSlide key={test.id}>
              <Testimonials {...test}></Testimonials>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}
