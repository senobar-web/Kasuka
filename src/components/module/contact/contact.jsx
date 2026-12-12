export default function Contact(props) {
  return (
    <li className="flex items-start gap-4 font-parastoo">
      <span className="w-11 h-11 bg-brand flex items-center justify-center rounded-md  shrink-0 ">
        {props.conIcon}
      </span>
      <div>
        <h3 className="mb-1 text-lg text-[#151515] ">{props.name}:</h3>
        <p className="text-sm leading-6 text-[#484848]">{props.adress} </p>
      </div>
    </li>
  );
}
