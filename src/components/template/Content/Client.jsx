import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay, A11y } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import Logo from "../../module/client/client";
import { ClientImg } from "../../../../Data";

export default function Client() {
  return (
    <section className="client pb-14 pt-5 " aria-label="مشتریان ما">
      <div className="container mx-auto px-4">
        <Swiper
          className=" client-swiper !pb-10" 
          breakpoints={{
            480: {
              slidesPerView: 3,
              spaceBetween: 30,
            },
            640: {
              slidesPerView: 4,
              spaceBetween: 40,
            },
            1024: {
              slidesPerView: 6,
              spaceBetween: 50,
            },
          }}
          modules={[Pagination, Autoplay, A11y]}
          autoplay={{
            delay: 1500,
            disableOnInteraction: false,
            pauseOnMouseEnter: true,
          }}
          loop={true}
          pagination={{
            clickable: true,
          }}
          spaceBetween={20}
          slidesPerView={2}
          dir="rtl"
        >
          {ClientImg.map((image) => (
            <SwiperSlide
              key={image.id}
              className="!flex !items-center !justify-center"
            >
              <Logo {...image}></Logo>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}
