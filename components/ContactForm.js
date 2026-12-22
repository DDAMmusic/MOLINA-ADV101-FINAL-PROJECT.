"use client";
import { useState } from "react";

const empty = { name: "", email: "", message: "" };

export default function ContactForm() {
  const [values, setValues] = useState(empty);
  const [status, setStatus] = useState(null);

  function handleChange(e) {
    setValues({ ...values, [e.target.name]: e.target.value });
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (Object.values(values).some((v) => !v.trim())) {
      setStatus({ ok: false, text: "Please fill in all fields." });
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
      setStatus({ ok: false, text: "Enter a valid email, like name@example.com." });
    } else {
      setStatus({ ok: true, text: "Success! Your message passed validation (demo only, nothing is sent)." });
      setValues(empty);
    }
  }

  const field = "mt-1 w-full rounded border border-slate-400 bg-transparent p-2";

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      <label className="block">Name
        <input name="name" value={values.name} onChange={handleChange} className={field} />
      </label>
      <label className="block">Email
        <input name="email" type="email" value={values.email} onChange={handleChange} className={field} />
      </label>
      <label className="block">Message
        <textarea name="message" rows="4" value={values.message} onChange={handleChange} className={field} />
      </label>
      <button className="rounded bg-blue-700 px-5 py-2 text-white">Send message</button>
      {status && (
        <p role="status" className={status.ok ? "text-green-700 dark:text-green-400" : "text-red-700 dark:text-red-400"}>
          {status.text}
        </p>
      )}
    </form>
  );
}
