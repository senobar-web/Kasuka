export default function FooterSocial(props) {
  return (
      <a
        href="javascript:void(0)"
         className="inline-flex size-10 items-center justify-center rounded-md bg-white/10 text-white transition-colors duration-300 hover:bg-brand hover:text-black focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
      >
        {props.logo}
      </a>
  );
}
