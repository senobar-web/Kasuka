import Header from "../../module/Header/Header";
import Footer from "../../module/Footer/Footer";
import ScrollTop from "../../module/scrollButton/Scroll";
import Content from "../../template/Content/Content";
import AOS from "aos";
import "aos/dist/aos.css";
import { useEffect } from "react";

export default function Index() {
  useEffect(() => {
    AOS.init({
      disable: false,
      duration: 700,
      easing: "ease-out-cubic",
      once: true,
      mirror: false,
      offset: 40,
    });
    AOS.refresh();
  }, []);
  return (
    <div className="flex min-h-screen flex-col overflow-x-hidden bg-white text-gray-900 antialiased">
      <Header />
      <Content />
      <Footer />
      <ScrollTop></ScrollTop>
    </div>
  );
}
