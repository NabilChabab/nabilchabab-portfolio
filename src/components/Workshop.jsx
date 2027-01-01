import HoneypotField from "@/components/HoneypotField";
import { ScrollAnimation } from "@/components/ScrollAnimation";
import Ticket from "@/components/Ticket";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import { PRIVACY } from "@/config/contact";
import { whatsappLink } from "@/utils/helpers";
import { sendForm } from "@/utils/sendForm";
import { CalendarDays, Send } from "lucide-react";
import { useState } from "react";

/** The free workshop: what, when, and the registration form. */
const Workshop = ({ t }) => {
  // idle, sending, sent or failed
  const [status, setStatus] = useState("idle");

  const handleSubmit = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus("sending");
    const data = Object.fromEntries(new FormData(form));
    const sent = await sendForm("workshop", data);
    setStatus(sent ? "sent" : "failed");
    if (sent) form.reset();
  };

  return (
    <section id="workshop" className="section">
      <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <ScrollAnimation from="left">
          <p className="font-semibold text-accent">{t.badge}</p>
          <h2 className="section-title mt-2">{t.title}</h2>
          <p className="mt-5 flex items-start gap-3 text-xl font-semibold text-fg">
            <CalendarDays
              className="mt-0.5 h-6 w-6 shrink-0 text-accent"
              aria-hidden="true"
            />
            <span>
              {t.when}
              <span className="block text-base font-normal text-muted">
                {t.zone}
              </span>
            </span>
          </p>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted-soft">
            {t.lead}
          </p>
          <Ticket
            className="mt-8 w-fit -rotate-2"
            title={t.menu}
            lines={t.topics}
            note={t.note}
          />
        </ScrollAnimation>

        <ScrollAnimation from="right">
          <form
            onSubmit={handleSubmit}
            className="relative grid gap-5 rounded-2xl border border-hairline bg-panel p-5 sm:p-8"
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
            <label className="field">
              {t.question}
              <textarea
                name="message"
                rows={3}
                maxLength={1000}
                placeholder={t.questionHint}
              />
            </label>
            <div className="btn-row">
              <button
                type="submit"
                disabled={status === "sending"}
                className="btn btn-primary disabled:opacity-60"
              >
                <Send className="h-4 w-4" aria-hidden="true" />
                {status === "sending" ? t.sending : t.submit}
              </button>
              <a
                href={whatsappLink("WORKSHOP")}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-whatsapp"
              >
                <WhatsAppIcon className="h-5 w-5" />
                {t.whatsapp}
              </a>
            </div>
            <p className="text-sm text-muted">
              {t.whatsappHint} {PRIVACY}
            </p>
            <p role="status" className="text-fg empty:hidden">
              {(status === "sent" || status === "failed") && t[status]}
            </p>
          </form>
        </ScrollAnimation>
      </div>
    </section>
  );
};

export default Workshop;
