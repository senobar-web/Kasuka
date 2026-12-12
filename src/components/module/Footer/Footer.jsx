import Links from "../../template/Footer/Link";
import Services from "../../template/Footer/Services";
import FooterSocial from "../../template/Footer/FooterSocial";
import { SocialFooter, FooterLinks, ServicesFooter } from "../../../../Data";
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-[#151515] pt-16 pb-8 ">
      <div className="mx-auto max-w-screen-xl px-4 font-parastoo sm:px-6">
        <div className="grid grid-cols-1  gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:items-start">
          <div>
            <Link
              to="/"
              className="flex items-center  mb-5 h-12"
              aria-label="بازگشت به صفحه اصلی Kasuka"
            >
              <img
                src="/images/logo.png"
                alt="لوگوی Kasuka"
                width={48}
                height={48}
                loading="lazy"
                className="size-12 object-contain"
              />
              <span className="text-white text-2xl font-bold ">Kasuka</span>
            </Link>
            <address className="space-y-2 text-sm not-italic leading-6 text-white/80">
              <p>تهران خیابان آزادی</p>
              <p>
                تلفن:{" "}
                <a
                  href="tel:01234567895"
                  dir="ltr"
                  className="transition-colors hover:text-brand"
                >
                  01234567895
                </a>
              </p>
              <p>
                ایمیل:{" "}
                <a
                  href="mailto:info@example.com"
                  className="transition-colors hover:text-brand"
                >
                  info@example.com
                </a>
              </p>
            </address>
            <div className="mt-4 flex items-center gap-2">
              {SocialFooter.map((media) => (
                <FooterSocial key={media.id} {...media}></FooterSocial>
              ))}
            </div>
          </div>

          <nav
            aria-label="لینک‌های مفید"
            className="text-white h-[228px] mb-5 "
          >
            <h2 className="mb-5 flex h-12 items-center text-base font-semibold text-white">
              لینک های مفید
            </h2>
            <ul className="space-y-1">
              {FooterLinks.map((link) => (
                <Links {...link} key={link.id}></Links>
              ))}
            </ul>
          </nav>
          <nav aria-label="خدمات ما">
            <h2 className="mb-5 flex h-12 items-center text-base font-semibold text-white">
              خدمات ما{" "}
            </h2>
            <ul className="space-y-1">
              {ServicesFooter.map((serv) => (
                <Services {...serv} key={serv.id}></Services>
              ))}
            </ul>
          </nav>
          <div>
            <h2 className="mb-5 flex h-12 items-center text-base font-semibold text-white ">
              خبرنامه ما
            </h2>
            <p className="mb-4 text-sm leading-6 text-white/70">
              با این حال ، هیچ یک از چیزهایی که من می خوانم تقصیر بزرگ ما نخواهد
              بود
            </p>
            <form className="flex " >
              <label htmlFor="newsletter-email" className="sr-only">
                آدرس ایمیل
              </label>
              <div className="flex overflow-hidden rounded-xl border border-gray-700 bg-gray-50 focus-within:border-brand focus-within:ring-2 focus-within:ring-brand/40 ">
                <input
                  type="email"
                  id="newsletter-email"
                  name="email"
                  placeholder="ایمیل شما"
                  className="w-full bg-transparent p-2.5 text-sm text-gray-900 placeholder:text-gray-500 focus:outline-none "
                  required
                />
                <button
                  type="submit"
                  className="shrink-0 cursor-pointer bg-brand px-4 text-sm font-medium text-black transition-colors hover:brightness-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand  "
                >
                  دنبال کردن
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </footer>
  );
}
