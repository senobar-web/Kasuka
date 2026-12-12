import About from "./About";
import Banner from "./Banner";
import Client from "./Client";
import ContactUs from "./ContactUs";
import ExampleWork from "./ExampleWork";
import Features from "./Features";
import Teams from "./Teams";
import Testimonial from "./Testimonial";

export default function Content() {
  return (
    <div className="flex w-full flex-col overflow-x-clip">
      <Banner />
      <div className="flex w-full flex-col gap-12 sm:gap-16 lg:gap-24">
        <About />
        <Client />
        <Features />
        <ExampleWork />
        <Testimonial />
        <Teams />
        <ContactUs />
      </div>
    </div>
  );
}
