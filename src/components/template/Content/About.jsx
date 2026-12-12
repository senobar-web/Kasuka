import Abouts from "../../module/about/Abouts";
import { TextAbout } from "../../../../Data";

export default function About() {
  return (
    <section
      aria-labelledby="about-title"
      className="about py-12 md:py-16"
      id="about"
    >
      <div className="container mx-auto px-4">
        <div className="flex flex-col-reverse  gap-8  lg:flex-row lg:items-stretch lg:gap-12">
          <div
            className=" flex w-full flex-col justify-center font-parastoo lg:w-1/2 text-[#444444]"
            data-aos="fade-right"
            data-aos-delay="100"
          >
            <h2
              id="about-title"
              className="mb-3 text-2xl font-bold leading-tight md:text-3xl  "
            >
              شرکت دیجیتال کاسوکا
            </h2>
            <p className="mb-4  text-[15px] leading-7 text-neutral-600 md:text-base md:leading-8 ">
              شرکت دیجیتال مارکتینگ نوآد به عنوان شرکتی پیشرو در صنعت دیجیتال
              مارکتینگ ایران در تلاش است تا با بهره گیری از دانش فنی روز و ارایه
              راهکارهای نوین بازاریابی و برندینگ، با پیشرفت کسب و کارهای داخلی
              نقش مهمی در شکوفایی اقتصادی ایران ایفا نماید و با تثبیت نام نوآد
              به عنوان تخصصی ترین برند دیجیتال مارکتینگ در ایران و گسترش نام آن
              در بازارهای جهانی به صادرات خدمات مبتنی بر تکنولوژی های نوین گام
              بردارد. نوآد پیشرفت خود در طول یک دهه فعالیت را مرهون شفافیت،
              انسجام و پایبندی به نتایج پیش بینی شده مشتریان خود می داند. سرمایه
              گذاری روی تکنولوژی های نوین، کیفیت و نوآوری، پایبندی به تعهدات،
              رضایتمندی و وفاداری مشتریان، نیروی انسانی متمرکز و پویا از ارزش
              های ذاتی نوآد می باشند.
            </p>
            <ul className=" mb-4  flex flex-col gap-2.5  text-neutral-700">
              {TextAbout.map((text) => (
                <Abouts {...text} key={text.id}></Abouts>
              ))}
            </ul>
            <p className=" text-[15px] leading-7 text-neutral-600 md:text-base md:leading-8 ">
              خدمات نوآد در جهت یکپارچه سازی تمامی فعالیت های یک کسب و کار از
              مرحله ورود به بازار، ساخت، گسترش و ایجاد تصویری یکپاچه از برند،
              دیجیتال مارکتینگ، افزایش مزیت رقابتی و سهم بازار تا مراحل پس از
              فروش و ایجاد وفاداری در مشتریان یک برند ارایه می گردد.
            </p>
          </div>
          <div
            className="w-full self-stretch lg:w-1/2"
            data-aos="fade-left"
            data-aos-delay="100"
          >
            <img
              src="/images/about.jpg"
              alt="تیم شرکت دیجیتال کاسوکا"
              width={640}
              height={480}
              loading="lazy"
              className="aspect-[4/3] h-full max-h-[320px] w-full  object-cover  lg:aspect-auto lg:max-h-none lg:min-h-[480px]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
