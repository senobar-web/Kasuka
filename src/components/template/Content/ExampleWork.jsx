import { ExWork } from "../../../../Data";
import { useState } from "react";
import ExampleWorks from "../../module/exapleOfWork/ExampleWorks";
import Title from "../../module/title/title";
import CategoryBtn from "../../module/categoryBtn/CategoryBtn";

const allCategories = ["همه", ...new Set(ExWork.map((work) => work.category))];

export default function ExampleWork() {
  const [categories] = useState(allCategories);
  const [portfolio, setPortfolio] = useState(ExWork);
  const filterWork = (category) => {
    if (category === "همه") {
      setPortfolio(ExWork);
      return;
    }
    let filteredCategory = ExWork.filter((work) => work.category === category);
    setPortfolio(filteredCategory);
  };

  return (
    <section className="pt-5 pb-14" id="examplework">
      <div className="container mx-auto px-4" data-aos="fade-up">
        <Title title="نمونه کارها" text="نمونه کارهای ما را بررسی کنید" />
        <div
          className="flex flex-wrap justify-center gap-2 mb-6"
          data-aos="fade-up"
          data-aos-delay="100"
        >
          <CategoryBtn categories={categories} filterWork={filterWork} />
        </div>
        <div
          className="columns-1 md:columns-2 lg:columns-3 gap-2 md:gap-3"
          data-aos="fade-up"
          data-aos-delay="200"
        >
          {portfolio.map((port) => (
            <ExampleWorks ExWork={portfolio} {...port} key={port.id} />
          ))}
        </div>
      </div>
    </section>
  );
}
