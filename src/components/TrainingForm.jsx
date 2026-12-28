import WhatsAppIcon from "@/components/WhatsAppIcon";
import { CONTACT_INFO } from "@/config/contact";
import { schools } from "@/config/training";
import { whatsappLink } from "@/utils/helpers";
import { Mail } from "lucide-react";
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
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const line = (label, key) => {
      const value = data.get(key).trim();
      return value && `${label}: ${value}`;
    };
    const text = [
      `${t.intro}\n`,
      line(t.name, "name"),
      line(t.school, "school"),
      line(t.level, "level"),
      line(t.goal, "goal"),
      line("Message", "message"),
    ]
      .filter(Boolean)
      .join("\n");

    if (e.nativeEvent.submitter?.value === "email") {
      window.location.href = `mailto:${CONTACT_INFO.email}?subject=${encodeURIComponent(t.subject)}&body=${encodeURIComponent(text)}`;
    } else {
      window.open(whatsappLink(text), "_blank", "noopener");
    }
    setSent(true);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="grid gap-5 rounded-2xl border border-hairline bg-panel p-5 sm:grid-cols-2 sm:p-8"
    >
      <label className="field sm:col-span-2">
        {t.name}
        <input name="name" required maxLength={80} autoComplete="name" />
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
      <div className="flex flex-wrap gap-3 sm:col-span-2">
        <button type="submit" value="whatsapp" className="btn btn-whatsapp">
          <WhatsAppIcon className="h-5 w-5" />
          {t.submit}
        </button>
        <button
          type="submit"
          value="email"
          className="btn text-muted hover:text-fg"
        >
          <Mail className="h-4 w-4" aria-hidden="true" />
          {t.email}
        </button>
      </div>
      <p role="status" className="text-sm text-muted sm:col-span-2">
        {sent && (
          <>
            {t.sent}{" "}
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
