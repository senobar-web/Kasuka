import { useState, useEffect } from "react";
import { FaArrowUp } from "react-icons/fa6";

export default function ScrollTop() {
  const [isVisible, setIsVisible] = useState(false);
  const toggleVisiblity = () => {
    if (window.pageYOffset > 25) {
      setIsVisible(true);
    } else {
      setIsVisible(false);
    }
  };
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };
  useEffect(() => {
    window.addEventListener("scroll", toggleVisiblity);
    return () => {
      window.removeEventListener("scroll", toggleVisiblity);
    };
  }, []);

  return (
    <>
      {isVisible && (
        <button
          className=" cursor-pointer px-2.5 py-2.5 bg-brand fixed bottom-6 right-4 z-50 rounded-md flex justify-center items-center group hover:bg-[#151515] "
          onClick={() => scrollToTop()}
        >
          <FaArrowUp className="group-hover:text-brand size-4" />
        </button>
      )}
    </>
  );
}
