"use client";

import { useState } from "react";
import { useForm } from "@/hooks/useForm";
import SectionTitle from "../shared/SectionTitle";

export interface ContactFormValues {
  name: string;
  email: string;
  message: string;
}

const validate = (values: ContactFormValues) => {
  const errors: Partial<ContactFormValues> = {};

  if (!values.name.trim()) {
    errors.name = "Name is required";
  }

  if (!values.email.trim()) {
    errors.email = "Email is required";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
    errors.email = "Enter a valid email";
  }

  if (!values.message.trim()) {
    errors.message = "Message is required";
  } else if (values.message.trim().length < 10) {
    errors.message = "Message must be at least 10 characters";
  }

  return errors;
};

export default function ContactPanel() {
  const [loading, setLoading] = useState<boolean>(false);
  const [success, setSuccess] = useState<string>("");

  const { values, errors, touched, handleChange, handleBlur, handleSubmit, reset } =
    useForm<ContactFormValues>({ name: "", email: "", message: "" }, validate);

  const submitForm = async (formData: ContactFormValues) => {
    setLoading(true);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || "Failed to send message");
      }

      reset();
      setSuccess("Message sent successfully!");
    } catch (err: any) {
      alert(err.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div className="w-full">
        <SectionTitle title="Contact Us" />

        <div className="max-w-[560px] mx-auto bg-white dark:bg-slate-800 p-8 rounded-xl border border-slate-200 dark:border-slate-700 text-center shadow-sm">
          <h2 className="text-green-400 mb-4 text-2xl font-bold">✅ Thank You!</h2>

          <p className="text-slate-500 dark:text-slate-400 mb-6 leading-relaxed">
            Your message has been sent successfully. We appreciate your feedback.
          </p>

          <button
            onClick={() => setSuccess("")}
            className="px-5 py-3 bg-sky-500 hover:bg-sky-600 text-white border-none rounded-lg cursor-pointer font-semibold transition-colors"
          >
            Send Another Message
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full">
      <SectionTitle title="Contact Us" />

      <div className="max-w-[560px] mx-auto bg-white dark:bg-slate-800 p-8 rounded-xl border border-slate-200 dark:border-slate-700 shadow-sm">
        <form onSubmit={handleSubmit(submitForm)} className="flex flex-col gap-1">
          <input
            className="w-full p-3 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-slate-100 text-sm outline-none focus:border-sky-500 dark:focus:border-sky-500 transition-colors"
            name="name"
            placeholder="Your Name"
            value={values.name}
            onChange={handleChange}
            onBlur={handleBlur}
            aria-invalid={touched.name && !!errors.name}
          />

          {touched.name && errors.name && (
            <p role="alert" className="text-red-400 m-0 mb-3 text-[13px]">
              {errors.name}
            </p>
          )}
          {!touched.name || !errors.name ? <div className="mb-3" /> : null}

          <input
            className="w-full p-3 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-slate-100 text-sm outline-none focus:border-sky-500 dark:focus:border-sky-500 transition-colors"
            name="email"
            type="email"
            placeholder="Your Email"
            value={values.email}
            onChange={handleChange}
            onBlur={handleBlur}
            aria-invalid={touched.email && !!errors.email}
          />

          {touched.email && errors.email && (
            <p role="alert" className="text-red-400 m-0 mb-3 text-[13px]">
              {errors.email}
            </p>
          )}
          {!touched.email || !errors.email ? <div className="mb-3" /> : null}

          <textarea
            className="w-full p-3 min-h-[120px] rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-slate-100 text-sm outline-none focus:border-sky-500 dark:focus:border-sky-500 transition-colors resize-y"
            name="message"
            placeholder="Your message"
            value={values.message}
            onChange={handleChange}
            onBlur={handleBlur}
            aria-invalid={touched.message && !!errors.message}
          />

          {touched.message && errors.message && (
            <p role="alert" className="text-red-400 m-0 mb-3 text-[13px]">
              {errors.message}
            </p>
          )}
          {!touched.message || !errors.message ? <div className="mb-3" /> : null}

          <button
            type="submit"
            disabled={loading}
            className={`w-full p-3 bg-sky-500 text-white border-none rounded-lg font-semibold transition-colors mt-2 ${
              loading ? "opacity-70 cursor-not-allowed" : "hover:bg-sky-600 cursor-pointer"
            }`}
          >
            {loading ? "Sending..." : "Send Message"}
          </button>
        </form>
      </div>
    </div>
  );
}

