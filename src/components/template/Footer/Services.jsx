import { MdOutlineKeyboardArrowLeft } from "react-icons/md";

export default function Services(props) {
  return (
    <li className="flex items-center gap-1 ">
      <MdOutlineKeyboardArrowLeft
        ria-hidden="true"
        className="text-brand size-5 shrink-0 "
      />
      <a
        href="javascript:void(0)"
        className="block w-full py-1.5 text-sm text-white/70 transition-colors duration-300 hover:text-brand focus-visible:outline-2 focus-visible:outline-brand"
      >
        {props.subject}
      </a>
    </li>
  );
}
