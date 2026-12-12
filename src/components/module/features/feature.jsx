export default function Feature(props) {
  return (
    <div
      className="flex items-start gap-4 "
      data-aos="zoom-in"
      data-aos-delay="150"
    >
      <span className="text-brand shrink-0 ">{props.iconFea}</span>
      <div className=" font-parastoo ">
        <h3 className="text-xl text-[#444444] mt-1.5  mb-2.5 ">
          {props.header}
        </h3>
        <p className="text-sm leading-6  text-[#848484] "> {props.descript}</p>
      </div>
    </div>
  );
}
