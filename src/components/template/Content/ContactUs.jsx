import Title from "../../module/title/title";
import Contact from "../../module/contact/contact";
import Form from "../../module/form/Form";
import { ContactAddress } from "../../../../Data";

export default function ContactUs() {
  return (
    <section className="contactUs py-14 " id="contact" aria-label="تماس با ما">
      <div className="container mx-auto px-4" data-aos="fade-up">
        {<Title title="تماس با ما" text="با ما تماس بگیرید"></Title>}
        <div className="flex flex-col gap-8  lg:flex-row  lg:gap-12">
          <ul className="flex w-full flex-col gap-6 lg:w-2/5">
            {ContactAddress.map((contact) => (
              <Contact {...contact} key={contact.id} />
            ))}
          </ul>
          <div className="w-full lg:w-3/5">
            <Form />
          </div>
        </div>
      </div>
    </section>
  );
}
