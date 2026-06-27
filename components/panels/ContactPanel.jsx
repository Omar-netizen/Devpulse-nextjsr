"use client";

import { useState } from "react";
import { useForm } from "@/hooks/useForm";
import SectionTitle from "../shared/SectionTitle";

const validate = (values) => {
  const errors = {};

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
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");

  const { values, errors, touched, handleChange, handleBlur, handleSubmit, reset } =
    useForm({ name: "", email: "", message: "" }, validate);

  const submitForm = async (formData) => {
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
    } catch (err) {
      alert(err.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  const inputStyle = {
    width: "100%",
    padding: "0.75rem",
    marginBottom: "0.25rem",
    borderRadius: "8px",
    border: "1px solid var(--border)",
    background: "var(--bg)",
    color: "var(--text-primary)",
    fontSize: "14px",
    boxSizing: "border-box",
  };

  const cardStyle = {
    maxWidth: "560px",
    margin: "0 auto",
    background: "var(--surface)",
    padding: "2rem",
    borderRadius: "12px",
    border: "1px solid var(--border)",
  };

  if (success) {
    return (
      <div>
        <SectionTitle title="Contact Us" />

        <div style={{ ...cardStyle, textAlign: "center" }}>
          <h2 style={{ color: "#4ade80", marginBottom: "1rem" }}>✅ Thank You!</h2>

          <p
            style={{
              color: "var(--text-secondary)",
              marginBottom: "1.5rem",
              lineHeight: "1.6",
            }}
          >
            Your message has been sent successfully. We appreciate your feedback.
          </p>

          <button
            onClick={() => setSuccess("")}
            style={{
              padding: "0.75rem 1.25rem",
              background: "#3b82f6",
              color: "#ffffff",
              border: "none",
              borderRadius: "8px",
              cursor: "pointer",
              fontWeight: 600,
            }}
          >
            Send Another Message
          </button>
        </div>
      </div>
    );
  }

  return (
    <div>
      <SectionTitle title="Contact Us" />

      <div style={cardStyle}>
        <form onSubmit={handleSubmit(submitForm)}>
          <input
            style={inputStyle}
            name="name"
            placeholder="Your Name"
            value={values.name}
            onChange={handleChange}
            onBlur={handleBlur}
            aria-invalid={touched.name && !!errors.name}
          />

          {touched.name && errors.name && (
            <p role="alert" style={{ color: "#f87171", marginBottom: "1rem", fontSize: "13px" }}>
              {errors.name}
            </p>
          )}

          <input
            style={inputStyle}
            name="email"
            type="email"
            placeholder="Your Email"
            value={values.email}
            onChange={handleChange}
            onBlur={handleBlur}
            aria-invalid={touched.email && !!errors.email}
          />

          {touched.email && errors.email && (
            <p role="alert" style={{ color: "#f87171", marginBottom: "1rem", fontSize: "13px" }}>
              {errors.email}
            </p>
          )}

          <textarea
            style={{ ...inputStyle, minHeight: "120px" }}
            name="message"
            placeholder="Your message"
            value={values.message}
            onChange={handleChange}
            onBlur={handleBlur}
            aria-invalid={touched.message && !!errors.message}
          />

          {touched.message && errors.message && (
            <p role="alert" style={{ color: "#f87171", marginBottom: "1rem", fontSize: "13px" }}>
              {errors.message}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            style={{
              width: "100%",
              padding: "0.75rem",
              background: "#3b82f6",
              color: "#fff",
              border: "none",
              borderRadius: "8px",
              cursor: loading ? "not-allowed" : "pointer",
              fontWeight: 600,
            }}
          >
            {loading ? "Sending..." : "Send Message"}
          </button>
        </form>
      </div>
    </div>
  );
}
