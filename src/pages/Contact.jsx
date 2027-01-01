import { CONTACT_INFO, PRIVACY } from "@/config/contact";
import { ScrollAnimation } from "@/components/ScrollAnimation";
import HoneypotField from "@/components/HoneypotField";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import { validateContactForm } from "@/utils/helpers";
import { sendForm } from "@/utils/sendForm";
import {
  Clock,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Send,
} from "lucide-react";
import { useState } from "react";

const INITIAL_FORM = { name: "", email: "", subject: "", message: "" };

const mailtoLink = ({ name, email, subject, message }) => {
  const body = `Name: ${name}\nEmail: ${email}\n\n${message}`;
  return `mailto:${CONTACT_INFO.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
};

const Contact = () => {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [submitStatus, setSubmitStatus] = useState("idle");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitStatus("idle");

    const validationErrors = validateContactForm(formData);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setSubmitStatus("sending");
    const { website } = Object.fromEntries(new FormData(e.currentTarget));
    if (await sendForm("contact", { ...formData, website })) {
      setFormData(INITIAL_FORM);
      setSubmitStatus("success");
    } else {
      setSubmitStatus("failed");
    }
  };

  const handleChange = (field) => (e) => {
    setFormData((prev) => ({ ...prev, [field]: e.target.value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  const contactInfo = [
    {
      icon: <Mail className="w-5 h-5" />,
      label: "Email",
      value: CONTACT_INFO.email,
      link: `mailto:${CONTACT_INFO.email}`,
    },
    {
      icon: <Phone className="w-5 h-5" />,
      label: "Phone",
      value: CONTACT_INFO.phone,
      link: `tel:${CONTACT_INFO.phoneRaw}`,
    },
    {
      icon: <MapPin className="w-5 h-5" />,
      label: "Location",
      value: CONTACT_INFO.location,
    },
    {
      icon: <Clock className="w-5 h-5" />,
      label: "Time Zone",
      value: CONTACT_INFO.timezone,
    },
  ];

  const socialLinks = [
    {
      icon: <Github className="w-5 h-5" />,
      label: "GitHub",
      link: CONTACT_INFO.github,
    },
    {
      icon: <Linkedin className="w-5 h-5" />,
      label: "LinkedIn",
      link: CONTACT_INFO.linkedin,
    },
    {
      icon: <WhatsAppIcon className="w-5 h-5" />,
      label: "WhatsApp",
      link: `https://wa.me/${CONTACT_INFO.whatsapp}`,
    },
  ];

  return (
    <div className="section">
      <ScrollAnimation as="h2" className="section-title">
        Place an order
      </ScrollAnimation>
      <ScrollAnimation as="p" delay={100} className="section-lead">
        A project, a question or just a hello. Write to me.
      </ScrollAnimation>

      <div className="grid lg:grid-cols-[1fr,1.5fr] gap-8 sm:gap-12">
        <div className="space-y-6 sm:space-y-8">
          <ScrollAnimation from="left">
            <div className="bg-panel p-5 sm:p-6 rounded-xl">
              <h3 className="text-lg sm:text-xl font-semibold mb-4 sm:mb-6">
                Contact Information
              </h3>
              <div className="space-y-3 sm:space-y-4">
                {contactInfo.map((info) => (
                  <div key={info.label} className="group">
                    {info.link ? (
                      <a
                        href={info.link}
                        className="flex items-center space-x-3 p-2 sm:p-3 rounded-lg hover:bg-surface-3 transition-colors"
                      >
                        <div className="text-muted group-hover:text-fg transition-colors">
                          {info.icon}
                        </div>
                        <div>
                          <p className="text-xs sm:text-sm text-muted">
                            {info.label}
                          </p>
                          <p className="text-sm sm:text-base text-fg">
                            {info.value}
                          </p>
                        </div>
                      </a>
                    ) : (
                      <div className="flex items-center space-x-3 p-2 sm:p-3">
                        <div className="text-muted">{info.icon}</div>
                        <div>
                          <p className="text-xs sm:text-sm text-muted">
                            {info.label}
                          </p>
                          <p className="text-sm sm:text-base text-fg">
                            {info.value}
                          </p>
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </ScrollAnimation>

          <ScrollAnimation from="left">
            <div className="bg-panel p-5 sm:p-6 rounded-xl">
              <h3 className="text-lg sm:text-xl font-semibold mb-4 sm:mb-6">
                Connect with Me
              </h3>
              <div className="flex flex-wrap gap-3 sm:gap-4">
                {socialLinks.map((social) => (
                  <a
                    key={social.label}
                    href={social.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-3 sm:px-4 py-2 bg-surface-3 rounded-lg hover:bg-ghost transition-colors group flex-1 sm:flex-none justify-center sm:justify-start"
                  >
                    <span className="text-muted group-hover:text-fg transition-colors">
                      {social.icon}
                    </span>
                    <span className="text-muted group-hover:text-fg transition-colors text-sm">
                      {social.label}
                    </span>
                  </a>
                ))}
              </div>
            </div>
          </ScrollAnimation>
        </div>

        <ScrollAnimation from="right">
          <div className="bg-panel p-6 sm:p-8 rounded-xl">
            <h3 className="text-lg sm:text-xl font-semibold mb-6 text-fg">
              Send a Message
            </h3>

            <form
              onSubmit={handleSubmit}
              className="relative space-y-5 sm:space-y-6"
              noValidate
            >
              <HoneypotField />
              <div className="grid md:grid-cols-2 gap-5 sm:gap-6">
                <div>
                  <label
                    htmlFor="name"
                    className="block text-sm font-medium mb-2 text-fg"
                  >
                    Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    className={`w-full px-4 py-2.5 rounded-lg bg-surface-3 border text-fg ${errors.name ? "border-red-500" : "border-hairline"} focus:border-hairline-stronger focus:ring-1 focus:ring-[color:var(--border-stronger)] outline-none transition-colors text-sm sm:text-base`}
                    value={formData.name}
                    onChange={handleChange("name")}
                  />
                  {errors.name && (
                    <p className="mt-1 text-xs text-red-400">{errors.name}</p>
                  )}
                </div>
                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm font-medium mb-2 text-fg"
                  >
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    className={`w-full px-4 py-2.5 rounded-lg bg-surface-3 border text-fg ${errors.email ? "border-red-500" : "border-hairline"} focus:border-hairline-stronger focus:ring-1 focus:ring-[color:var(--border-stronger)] outline-none transition-colors text-sm sm:text-base`}
                    value={formData.email}
                    onChange={handleChange("email")}
                  />
                  {errors.email && (
                    <p className="mt-1 text-xs text-red-400">{errors.email}</p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="subject"
                  className="block text-sm font-medium mb-2 text-fg"
                >
                  Subject
                </label>
                <input
                  type="text"
                  id="subject"
                  className={`w-full px-4 py-2.5 rounded-lg bg-surface-3 border text-fg ${errors.subject ? "border-red-500" : "border-hairline"} focus:border-hairline-stronger focus:ring-1 focus:ring-[color:var(--border-stronger)] outline-none transition-colors text-sm sm:text-base`}
                  value={formData.subject}
                  onChange={handleChange("subject")}
                />
                {errors.subject && (
                  <p className="mt-1 text-xs text-red-400">{errors.subject}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="block text-sm font-medium mb-2 text-fg"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  rows={5}
                  className={`w-full px-4 py-2.5 rounded-lg bg-surface-3 border text-fg ${errors.message ? "border-red-500" : "border-hairline"} focus:border-hairline-stronger focus:ring-1 focus:ring-[color:var(--border-stronger)] outline-none transition-colors resize-none text-sm sm:text-base`}
                  value={formData.message}
                  onChange={handleChange("message")}
                />
                {errors.message && (
                  <p className="mt-1 text-xs text-red-400">{errors.message}</p>
                )}
              </div>

              <div role="status">
                {submitStatus === "success" && (
                  <p className="rounded-lg border border-green-500/40 bg-green-500/10 p-4 text-sm text-fg">
                    Thank you! Your message is sent. I will reply by email.
                  </p>
                )}
                {submitStatus === "failed" && (
                  <p className="rounded-lg border border-red-500/40 bg-red-500/10 p-4 text-sm text-fg">
                    Your message was not sent. Try again, or{" "}
                    <a href={mailtoLink(formData)} className="underline">
                      send it from your email app
                    </a>
                    .
                  </p>
                )}
              </div>

              <button
                type="submit"
                disabled={submitStatus === "sending"}
                className="w-full disabled:opacity-60 flex items-center justify-center gap-2 px-6 py-3 bg-cta text-cta rounded-lg font-medium hover:bg-cta-hover transition-colors text-sm sm:text-base"
              >
                <Send className="w-4 h-4" />
                {submitStatus === "sending" ? "Sending..." : "Send Message"}
              </button>
              <p className="text-sm text-muted">{PRIVACY}</p>
            </form>
          </div>
        </ScrollAnimation>
      </div>
    </div>
  );
};

export default Contact;
