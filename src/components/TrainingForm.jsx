import HoneypotField from "@/components/HoneypotField";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import { CONTACT_INFO, PRIVACY } from "@/config/contact";
import { schools } from "@/config/training";
import { whatsappLink } from "@/utils/helpers";
import { sendForm } from "@/utils/sendForm";
import { Send } from "lucide-react";
import { useState } from "react";

const Select = ({ name, label, choose, options }) => (
  <label className="field">
    {label}
    <select name={name} required defaultValue="">
      <option value="" disabled>
        {choose}
      </option>
      {options.map((option) => (
        <option key={option}>{option}</option>
      ))}
    </select>
  </label>
);

const TrainingForm = ({ t }) => {
  // idle, sending, sent, failed or whatsapp
  const [status, setStatus] = useState("idle");

  const openWhatsApp = (data) => {
    const lines = ["name", "contact", "school", "level", "goal", "message"]
      .filter((key) => data[key].trim())
      .map((key) => `${key === "message" ? "Message" : t[key]}: ${data[key]}`);
    window.open(
      whatsappLink([`${t.intro}\n`, ...lines].join("\n")),
      "_blank",
      "noopener",
    );
    setStatus("whatsapp");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form));

    if (e.nativeEvent.submitter?.value === "whatsapp") {
      openWhatsApp(data);
      return;
    }
    setStatus("sending");
    const sent = await sendForm("training", data);
    setStatus(sent ? "sent" : "failed");
    if (sent) form.reset();
  };

  const messages = { sent: t.sent, failed: t.failed, whatsapp: t.opened };

  return (
    <form
      onSubmit={handleSubmit}
      className="relative grid gap-5 rounded-2xl border border-hairline bg-panel p-5 sm:grid-cols-2 sm:p-8"
    >
      <HoneypotField />
      <label className="field">
        {t.name}
        <input name="name" required maxLength={80} autoComplete="name" />
      </label>
      <label className="field">
        {t.contact}
        <input name="contact" required minLength={6} maxLength={120} />
      </label>
      <Select
        name="school"
        label={t.school}
        choose={t.choose}
        options={[...schools, t.other]}
      />
      <Select
        name="level"
        label={t.level}
        choose={t.choose}
        options={t.levels}
      />
      <div className="sm:col-span-2">
        <Select
          name="goal"
          label={t.goal}
          choose={t.choose}
          options={t.goals}
        />
      </div>
      <label className="field sm:col-span-2">
        {t.message}
        <textarea
          name="message"
          rows={4}
          maxLength={1000}
          placeholder={t.messageHint}
        />
      </label>
      <div className="btn-row sm:col-span-2">
        <button
          type="submit"
          value="email"
          disabled={status === "sending"}
          className="btn btn-primary disabled:opacity-60"
        >
          <Send className="h-4 w-4" aria-hidden="true" />
          {status === "sending" ? (
            t.sending
          ) : (
            <>
              <span className="sm:hidden">{t.submitShort}</span>
              <span className="hidden sm:inline">{t.submit}</span>
            </>
          )}
        </button>
        <button type="submit" value="whatsapp" className="btn btn-whatsapp">
          <WhatsAppIcon className="h-5 w-5" />
          <span className="sm:hidden">{t.whatsapp}</span>
          <span className="hidden sm:inline">{t.submitWhatsapp}</span>
        </button>
      </div>
      <p className="text-sm text-muted sm:col-span-2">{PRIVACY}</p>
      <p role="status" className="text-fg sm:col-span-2">
        {messages[status]}
        {(status === "failed" || status === "whatsapp") && (
          <>
            {" "}
            <a className="underline" href={`mailto:${CONTACT_INFO.email}`}>
              {CONTACT_INFO.email}
            </a>
          </>
        )}
      </p>
    </form>
  );
};

export default TrainingForm;
