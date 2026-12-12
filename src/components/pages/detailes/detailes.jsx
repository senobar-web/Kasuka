import Header from "../../module/Header/Header";
import Footer from "../../module/Footer/Footer";
import Breadcrumb from "../../module/BreadCamb/BreadCamb";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import { Pagination, Autoplay, A11y } from "swiper/modules";
import { SLIDES } from "../../../../Data";

export default function Detailes() {
  return (
    <>
      <Header />
      <Breadcrumb
        links={[
          { id: 1, title: "خانه", to: "/" },
          { id: 2, title: "جزییات نمونه کارها", to: "/detail" },
        ]}
      />
      <section className="py-8 lg:py-12 ">
        <div className="container">
          <div className="flex flex-col gap-8 lg:flex-row lg:gap-12">
            <div className="w-full lg:w-1/2 ">
              <Swiper
                pagination={{
                  clickable: true,
                }}
                modules={[Pagination, Autoplay, A11y]}
                loop={true}
                autoplay={{
                  delay: 3000,
                  disableOnInteraction: false,
                  pauseOnMouseEnter: true,
                }}
                slidesPerView={1}
                spaceBetween={16}
                className="detail-swiper !pb-10 "
              >
                {SLIDES.map((slide) => (
                  <SwiperSlide key={slide.id}>
                    <img
                      src={slide.src}
                      alt={slide.alt}
                      width={800}
                      height={600}
                      loading="lazy"
                      className="aspect-[4/3] w-full rounded-2xl object-cover"
                    />
                  </SwiperSlide>
                ))}
              </Swiper>
            </div>
            <div className="w-full font-parastoo lg:w-1/2 ">
              <div className="rounded-2xl bg-white p-6 shadow-md">
                <h2 className="mb-5 border-b border-neutral-100 pb-5 text-xl font-bold">
                  اطلاعات پروژه
                </h2>
                <dl className="space-y-3 text-[15px] leading-7">
                  <div className="flex gap-2">
                    <dt className="font-bold">دسته‌بندی:</dt>
                    <dd>طراحی وب‌سایت</dd>
                  </div>
                  <div className="flex gap-2">
                    <dt className="font-bold">مشتری:</dt>
                    <dd>شرکت ASU</dd>
                  </div>
                  <div className="flex gap-2">
                    <dt className="font-bold">تاریخ پروژه:</dt>
                    <dd>
                      <time dateTime="1991-09-03">12 شهریور 1370</time>
                    </dd>
                  </div>
                  <div className="flex gap-2">
                    <dt className="font-bold">آدرس پروژه:</dt>
                    <dd>
                      <a
                        href="#"
                        dir="ltr"
                        className="text-brand-dark hover:underline"
                      >
                        www.example.com
                      </a>
                    </dd>
                  </div>
                </dl>
              </div>

              <div className="p-1 pt-6 md:p-2 md:pt-6">
                <h1 className="mb-3 text-xl leading-8 md:text-2xl md:leading-9">
                  این نمونه ای از جزئیات نمونه کارها است
                </h1>
                <p className="text-justify text-[15px] leading-8 text-neutral-600 md:text-base">
                  او برای دنیای فیزیکی بازی می کرد. چه کسی باعث می شود آنها
                  احساس درد کنند ، و مخترع آنها نیز چنین هستند ، زیرا این کار
                  انگیزه های خودخواهانه است. آموزش نباید با مسئولیت ها کنار
                  گذاشته شود و نباید به عنوان مسئولیت این نیازها پذیرفته شود.
                  لذت مقام متهمان در این است که نمی دانند در همه زمانها شایسته
                  ترین افتخار است. اما دلیلی برای پیروی از او وجود ندارد ، زیرا
                  وقتی او را رها می کنند.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </>
  );
}
