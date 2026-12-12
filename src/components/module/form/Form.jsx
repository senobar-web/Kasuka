import { useState, useEffect, useRef } from "react";
const inputCls = (hasError) =>
  `h-13 w-full rounded-md border bg-white px-3 py-2 text-sm outline-none transition placeholder:text-neutral-400 focus:border-brand focus:ring-2 focus:ring-brand-light ${
    hasError ? "border-red-500" : "border-neutral-300"
  }`;
export default function Form() {
  const [form, setForm] = useState({
    firstName: "",
    email: "",
    title: "",
    message: "",
  });
  const [touched, setTouched] = useState(false);
  const [sent, setSent] = useState(false);
  const timer = useRef(null);

  const set = (key) => (e) => setForm((p) => ({ ...p, [key]: e.target.value }));
  const errors = {
    firstName: form.firstName.trim() === "",
    email: !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim()),
    title: form.title.trim() === "",
    message: form.message.trim() === "",
  };
  const isValid =
    !errors.firstName && !errors.email && !errors.title && !errors.message;

  const onSubmit = (e) => {
    e.preventDefault();
    setTouched(true);
    if (!isValid) return;
    setSent(true);
    setForm({ firstName: "", email: "", title: "", message: "" });
    setTouched(false);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setSent(false), 4000);
  };
  useEffect(() => () => clearTimeout(timer.current), []);

  return (
    <form
      noValidate
      autoComplete="off"
      className=" w-full font-parastoo tex-sm "
      onSubmit={onSubmit}
    >
      {sent && (
        <p
          role="status"
          className="bg-green-600 text-white p-3 mb-3 rounded-lg"
        >
          .ثبت اطلاعات با موفقیت انجام شد
        </p>
      )}
      <div className="flex flex-col md:flex-row   gap-3  ">
        <div className="w-full">
          <label htmlFor="name" className="sr-only">
            نام
          </label>
          <input
            id="name"
            type="text"
            placeholder="نام"
            aria-invalid={touched && errors.firstName}
            className={inputCls(touched && errors.firstName)}
            value={form.firstName}
            onChange={set("firstName")}
          />
          {touched && errors.firstName && (
            <span className="mt-1 block text-red-600">
              لطفا نام خود را وارد کنید.
            </span>
          )}
        </div>
        <div className="w-full">
          <label htmlFor="email" className="sr-only">
            ایمیل
          </label>
          <input
            id="email"
            type="email"
            placeholder="ایمیل"
            className={`${inputCls(touched && errors.email)} text-left placeholder:text-right`}
            value={form.email}
            aria-invalid={touched && errors.email}
            onChange={set("email")}
          />
          {touched && errors.email && (
            <span className="mt-1 block text-red-600">
              لطفا ایمیل معتبر وارد کنید.
            </span>
          )}
        </div>
      </div>
      <div className="mt-3">
        <label htmlFor="title" className="sr-only">
          عنوان
        </label>
        <input
          id="title"
          type="text"
          placeholder="عنوان"
          value={form.title}
          aria-invalid={touched && errors.title}
          onChange={set("title")}
          className={inputCls(touched && errors.title)}
        />
        {touched && errors.subject && (
          <span className="mt-1 block text-red-600">
            لطفا عنوان را وارد کنید.
          </span>
        )}
      </div>
      <div className="mt-3">
        <label htmlFor="message" className="sr-only">
          پیام
        </label>
        <textarea
          name="message"
          id="message"
          className={`${inputCls(touched && errors.message)} min-h-[127px] resize-y`}
          value={form.message}
          onChange={set("message")}
          placeholder="پیام"
          aria-invalid={touched && errors.message}
        ></textarea>
        {touched && errors.message && (
          <span className="mt-1 block text-red-600">
            لطفا پیام را وارد کنید.
          </span>
        )}
      </div>
      <div className="flex justify-center">
        <button
          type="submit"
          className="cursor-pointer bg-brand  mt-4 rounded-md  px-8 py-2.5 text-base transition hover:brightness-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand active:scale-[0.98]"
        >
          ارسال پیام
        </button>
      </div>
    </form>
  );
}
