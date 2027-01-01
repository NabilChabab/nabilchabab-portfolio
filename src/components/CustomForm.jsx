import HoneypotField from "@/components/HoneypotField";
import { CONTACT_INFO, PRIVACY } from "@/config/contact";
import { sendForm } from "@/utils/sendForm";
import { Send } from "lucide-react";
import { useState } from "react";

const Question = ({ question }) => {
  const { id, label, type, required, options } = question;
  const props = { name: `q-${id}`, required };
  return (
    <label className="field">
      {required ? label : `${label} (optional)`}
      {type === "choice" && (
        <select {...props} defaultValue="">
          <option value="" disabled={required}>
            Choose
          </option>
          {options.map((option) => (
            <option key={option}>{option}</option>
          ))}
        </select>
      )}
      {type === "long" && <textarea {...props} rows={4} maxLength={5000} />}
      {type === "short" && <input {...props} maxLength={300} />}
    </label>
  );
};

/** A form made in the dashboard. Name and contact are always asked. */
const CustomForm = ({ form, preview = false }) => {
  // idle, sending, sent or failed
  const [status, setStatus] = useState("idle");

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (preview) return;
    const element = e.currentTarget;
    setStatus("sending");
    const data = Object.fromEntries(new FormData(element));
    const sent = await sendForm("custom", { ...data, id: form.id });
    setStatus(sent ? "sent" : "failed");
    if (sent) element.reset();
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="relative grid gap-5 rounded-2xl border border-hairline bg-panel p-5 sm:p-8"
    >
      <HoneypotField />
      <label className="field">
        Full name
        <input name="name" required maxLength={80} autoComplete="name" />
      </label>
      <label className="field">
        WhatsApp or email
        <input name="contact" required minLength={6} maxLength={120} />
      </label>
      {form.questions.map((question) => (
        <Question key={question.id} question={question} />
      ))}
      <button
        type="submit"
        disabled={status === "sending"}
        className="btn btn-primary justify-self-start disabled:opacity-60"
      >
        <Send className="h-4 w-4" aria-hidden="true" />
        {status === "sending" ? "Sending..." : form.button}
      </button>
      <p className="text-sm text-muted">{PRIVACY}</p>
      <p role="status" className="text-fg empty:hidden">
        {status === "sent" && form.thanks}
        {status === "failed" && (
          <>
            It was not sent. Try again, or write to me at{" "}
            <a className="underline" href={`mailto:${CONTACT_INFO.email}`}>
              {CONTACT_INFO.email}
            </a>
          </>
        )}
      </p>
    </form>
  );
};

export default CustomForm;
