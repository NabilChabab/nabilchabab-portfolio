import chef from "@/assets/chef.webp";
import HoneypotField from "@/components/HoneypotField";
import { CONTACT_INFO } from "@/config/contact";
import { sendForm } from "@/utils/sendForm";
import { Send } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";

/**
 * /review: the link I send to students and clients. The review waits in the
 * dashboard until I show it on the site.
 */
const Review = () => {
  // idle, sending, sent or failed
  const [status, setStatus] = useState("idle");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("sending");
    const data = Object.fromEntries(new FormData(e.currentTarget));
    const sent = await sendForm("review", data);
    setStatus(sent ? "sent" : "failed");
    if (sent) window.scrollTo({ top: 0, behavior: "instant" });
  };

  return (
    <div className="mx-auto max-w-2xl px-4 pb-16 pt-28 sm:px-6">
      <div className="mx-auto h-32 w-32 overflow-hidden rounded-full bg-[#ff6a3d]">
        <img
          src={chef}
          alt=""
          width={1170}
          height={1193}
          className="mt-3 w-full origin-top scale-[1.35]"
        />
      </div>
      {status === "sent" ? (
        <div role="status" className="text-center">
          <h1 className="section-title mt-6">Thank you!</h1>
          <p className="mx-auto mt-5 max-w-xl text-lg text-muted-soft">
            Your review is sent. I read every review before it appears on the
            site.
          </p>
          <Link to="/" className="btn btn-primary mt-8">
            See the portfolio
          </Link>
        </div>
      ) : (
        <>
          <h1 className="section-title mt-6 text-center">How was it?</h1>
          <p className="mx-auto mt-5 max-w-xl text-center text-lg leading-relaxed text-muted-soft">
            We worked or learned together? Tell people how it was, in two or
            three honest sentences. English, French or darija.
          </p>
          <form
            onSubmit={handleSubmit}
            className="relative mt-10 grid gap-5 rounded-2xl border border-hairline bg-panel p-5 sm:p-8"
          >
            <HoneypotField />
            <label className="field">
              Your review
              <textarea
                name="text"
                required
                minLength={10}
                maxLength={1000}
                rows={5}
                placeholder="What did we do together? What did it change for you?"
              />
            </label>
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="field">
                Full name
                <input
                  name="name"
                  required
                  maxLength={80}
                  autoComplete="name"
                />
              </label>
              <label className="field">
                School, job or company
                <input
                  name="role"
                  required
                  maxLength={120}
                  placeholder="Student at ENSA"
                />
              </label>
            </div>
            <label className="flex min-h-11 cursor-pointer items-start gap-3 text-fg">
              <input
                type="checkbox"
                name="consent"
                value="yes"
                required
                className="mt-0.5 h-5 w-5 shrink-0 accent-[var(--accent)]"
              />
              Nabil can show my review, my name and my school, job or company on
              his site and social media.
            </label>
            <button
              type="submit"
              disabled={status === "sending"}
              className="btn btn-primary justify-self-start disabled:opacity-60"
            >
              <Send className="h-4 w-4" aria-hidden="true" />
              {status === "sending" ? "Sending..." : "Send my review"}
            </button>
            <p className="text-sm text-muted">
              Changed your mind later? Ask me and I remove it.
            </p>
            <p role="status" className="text-fg empty:hidden">
              {status === "failed" && (
                <>
                  Your review was not sent. Try again, or write to me at{" "}
                  <a
                    className="underline"
                    href={`mailto:${CONTACT_INFO.email}`}
                  >
                    {CONTACT_INFO.email}
                  </a>
                </>
              )}
            </p>
          </form>
        </>
      )}
    </div>
  );
};

export default Review;
