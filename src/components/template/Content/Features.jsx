import Feature from "../../module/features/feature";
import { FeatureItem } from "../../../../Data";

export default function Features() {
  return (
    <section className="feature pt-5 pb-14 " aria-label="ویژگی‌ها">
      <div className="container mx-auto px-4">
        <div className=" flex flex-col gap-8 lg:flex-row lg:items-stretch lg:gap-12">
          <div
            data-aos="fade-right"
            data-aos-delay="150"
            className="w-full lg:w-1/2"
          >
            <img
              src="/images/features.jpg"
              alt="ویژگی ها"
              width={640}
              height={480}
              loading="lazy"
              className="h-full w-full object-cover"
            />
          </div>
          <div
            className="flex w-full flex-col justify-center gap-8 lg:w-1/2  "
            data-aos="fade-left"
            data-aos-delay="100"
          >
            {FeatureItem.map((feature) => (
              <Feature {...feature} key={feature.id}></Feature>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
