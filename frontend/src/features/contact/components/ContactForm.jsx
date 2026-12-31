import { useState } from "react";
import contactService from "../services/contactService";
import { validateContactForm } from "../validation/contactSchema";
import { notifyMutation } from "../../../utils/notifications";

const initialForm = { name: "", email: "", company: "", message: "" };

const ContactForm = () => {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState(null);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((previous) => ({ ...previous, [name]: value }));
    setErrors((previous) => ({ ...previous, [name]: undefined }));
    setFeedback(null);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (submitting) return;

    setFeedback(null);
    const result = validateContactForm(form);
    if (!result.success) {
      setErrors(result.errors);
      return;
    }

    setErrors({});
    setSubmitting(true);
    try {
      const response = await notifyMutation(() => contactService.sendMessage(result.data),
        "Message submitted successfully", "Unable to send your message. Please try again.");
      setFeedback({ success: true, message: response.message });
      setForm(initialForm);
    } catch (error) {
      const response = error.response?.data;
      if (Array.isArray(response?.errors)) {
        const fieldErrors = {};
        for (const issue of response.errors) {
          fieldErrors[issue.field] ??= issue.message;
        }
        setErrors(fieldErrors);
      }
      setFeedback({
        success: false,
        message: response?.message || "Unable to send your message. Please try again.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  const inputClass = "w-full rounded-md border border-stone-300 bg-white px-3 py-2 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-slate-900";
  const labelClass = "mb-1.5 block text-sm font-medium text-slate-900";
  const errorClass = "mt-1 text-sm text-red-600";

  return (
    <form onSubmit={handleSubmit} className="mt-6 space-y-5" noValidate>
      <fieldset disabled={submitting} className="space-y-5">
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="name" className={labelClass}>Full name *</label>
            <input id="name" name="name" type="text" autoComplete="name" required
              placeholder="Jane Cooper" maxLength={100} value={form.name}
              onChange={handleChange} aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? "name-error" : undefined} className={inputClass} />
            {errors.name && <p id="name-error" className={errorClass}>{errors.name}</p>}
          </div>
          <div>
            <label htmlFor="email" className={labelClass}>Email address *</label>
            <input id="email" name="email" type="email" autoComplete="email" required
              placeholder="jane@example.com" maxLength={254} value={form.email}
              onChange={handleChange} aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? "email-error" : undefined} className={inputClass} />
            {errors.email && <p id="email-error" className={errorClass}>{errors.email}</p>}
          </div>
        </div>
        <div>
          <label htmlFor="company" className={labelClass}>Company (optional)</label>
          <input id="company" name="company" type="text" autoComplete="organization"
            placeholder="Acme Inc." maxLength={150} value={form.company}
            onChange={handleChange} aria-invalid={Boolean(errors.company)}
            aria-describedby={errors.company ? "company-error" : undefined} className={inputClass} />
          {errors.company && <p id="company-error" className={errorClass}>{errors.company}</p>}
        </div>
        <div>
          <label htmlFor="message" className={labelClass}>Message *</label>
          <textarea id="message" name="message" rows={5} required
            placeholder="Tell us what you'd like to know..." maxLength={5000}
            value={form.message} onChange={handleChange}
            aria-invalid={Boolean(errors.message)}
            aria-describedby={errors.message ? "message-error" : undefined}
            className={`${inputClass} resize-y`} />
          {errors.message && <p id="message-error" className={errorClass}>{errors.message}</p>}
        </div>
      </fieldset>

      {feedback && (
        <p role={feedback.success ? "status" : "alert"}
          className={`rounded-md border px-3 py-2 text-sm ${feedback.success
            ? "border-emerald-200 bg-emerald-50 text-emerald-700"
            : "border-red-200 bg-red-50 text-red-700"}`}>
          {feedback.message}
        </p>
      )}

      <button type="submit" disabled={submitting}
        className="inline-flex items-center rounded-md bg-slate-950 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-50">
        {submitting ? "Sending..." : "Send message"}
      </button>
    </form>
  );
};

export default ContactForm;
