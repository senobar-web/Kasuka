import { RiCheckDoubleLine } from "react-icons/ri";

export default function Abouts({ subTitle }) {
  return (
    <li className="flex items-start gap-2.5">
      <RiCheckDoubleLine
        aria-hidden="true"
        className="mt-1 h-5 w-5 shrink-0 text-brand"
      />
      <p className="flex-1 text-[15px] leading-7 text-neutral-700 md:text-base md:leading-8 ">
        {subTitle}
      </p>
    </li>
  );
}
