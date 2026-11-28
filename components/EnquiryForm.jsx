"use client";

import { useState } from "react";

export default function EnquiryForm({ compact = false }) {
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [validationError, setValidationError] = useState("");

  async function handleSubmit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    setSubmitted(false);
    setError("");

    if (!form.checkValidity()) {
      setValidationError("Please complete all required fields and check that your details are valid.");
      form.querySelector(":invalid")?.focus();
      return;
    }

    setValidationError("");
    setSubmitting(true);

    const formData = new FormData(form);
    const enquiry = {
      name: formData.get("name"),
      phone: formData.get("phone"),
      email: formData.get("email") || "",
      interest: formData.get("interest"),
      consent: formData.has("consent"),
    };

    try {
      const response = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(enquiry),
      });
      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || "Unable to save your enquiry.");
      }

      setSubmitted(true);
      form.reset();
    } catch (submitError) {
      setError(submitError.message);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form className={`enquiry-form ${compact ? "compact-form" : ""}`} onSubmit={handleSubmit} noValidate>
      {submitted && <div className="success-message" role="status">Thank you! Your enquiry has been received.</div>}
      {error && <div className="success-message" role="alert">{error}</div>}
      <label>Your name<input name="name" type="text" placeholder="Enter your name" required /></label>
      <label>Mobile number<input name="phone" type="tel" placeholder="10-digit mobile number" pattern="[6-9][0-9]{9}" title="Enter a valid 10-digit Indian mobile number" required /></label>
      {!compact && <label>Email address <span className="optional">(optional)</span><input name="email" type="email" placeholder="Enter your email" /></label>}
      <label>How can we help?
        <select name="interest" defaultValue="Gold valuation">
          <option>Gold valuation</option><option>Sell old gold</option><option>Gold exchange</option><option>Other enquiry</option>
        </select>
      </label>
      <label className="consent"><input name="consent" type="checkbox" required /> I agree to be contacted regarding this enquiry.</label>
      <button className="btn btn-dark" type="submit" disabled={submitting}>{submitting ? "Submitting..." : "Submit enquiry"} <span>→</span></button>
      {validationError && <div className="validation-message" role="alert">{validationError}</div>}
    </form>
  );
}
