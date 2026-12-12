import Socialmedia from "../../module/social/socialMedia";
import { SocialIcon } from "../../../../Data";

export default function Team(props) {
  return (
    <div className="rounded-lg shadow-lg bg-white overflow-hidden flex flex-col relative group  transition duration-300 hover:-translate-y-1 hover:shadow-xl">
      <div className="relative">
        <img
          src={props.img}
          alt={props.firstName}
          loading="lazy"
          width={400}
          height={500}
          className=" aspect-[4/5] w-full object-cover "
        />
        <div className="absolute inset-x-0 bottom-4 flex items-center justify-center gap-2 opacity-100 transition duration-300 lg:opacity-0 lg:group-hover:opacity-100 lg:group-focus-within:opacity-100">
          {SocialIcon.map((social) => (
            <Socialmedia {...social} key={social.id}></Socialmedia>
          ))}
        </div>
      </div>
      <div className="p-4 text-center font-parastoo">
        <h3 className="mb-1 font-bold text-black "> {props.firstName}</h3>
        <p className="text-gray-400 text-sm"> {props.lastName}</p>
      </div>
    </div>
  );
}
