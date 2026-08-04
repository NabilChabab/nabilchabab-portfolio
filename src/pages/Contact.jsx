import { CONTACT_INFO, OFFICE_HOURS } from "@/config/contact";
import { AosText, ScrollAnimation } from "@/components/ScrollAnimation";
import { validateContactForm } from "@/utils/helpers";
import {
  Clock,
  Github,
  Linkedin,
  Mail,
  MapPin,
  MessageCircle,
  MessageSquare,
  Phone,
  Send,
} from "lucide-react";
import { useState } from "react";

const INITIAL_FORM = { name: "", email: "", subject: "", message: "" };

const openMailto = ({ name, email, subject, message }) => {
  const body = `Name: ${name}\nEmail: ${email}\n\n${message}`;
  const href = `mailto:${CONTACT_INFO.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  window.location.href = href;
};

const Contact = () => {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [submitStatus, setSubmitStatus] = useState("idle");

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitStatus("idle");

    const validationErrors = validateContactForm(formData);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    openMailto(formData);
    setFormData(INITIAL_FORM);
    setErrors({});
    setSubmitStatus("success");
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
      icon: <MessageCircle className="w-5 h-5" />,
      label: "WhatsApp",
      link: `https://wa.me/${CONTACT_INFO.whatsapp}`,
    },
  ];

  return (
    <div className="min-h-[80vh] pt-24 px-4 max-w-6xl mx-auto pb-24">
      <AosText as="div" className="flex items-center gap-3 mb-8 sm:mb-12">
        <MessageSquare className="w-7 h-7 sm:w-8 sm:h-8" />
        <h2 className="text-3xl sm:text-4xl font-bold gradient-text">
          Get in Touch
        </h2>
      </AosText>

      <div className="grid lg:grid-cols-[1fr,1.5fr] gap-8 sm:gap-12">
        <div className="space-y-6 sm:space-y-8">
          <ScrollAnimation delay={60}>
            <div className="bg-panel p-5 sm:p-6 rounded-xl backdrop-blur-sm">
              <AosText
                as="h3"
                delay={40}
                className="text-lg sm:text-xl font-semibold mb-4 sm:mb-6"
              >
                Contact Information
              </AosText>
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

          <ScrollAnimation delay={100}>
            <div className="bg-panel p-5 sm:p-6 rounded-xl backdrop-blur-sm">
              <AosText
                as="h3"
                delay={40}
                className="text-lg sm:text-xl font-semibold mb-4 sm:mb-6"
              >
                Connect with Me
              </AosText>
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

          <ScrollAnimation delay={140}>
            <div className="bg-panel p-5 sm:p-6 rounded-xl backdrop-blur-sm">
              <AosText
                as="h3"
                delay={40}
                className="text-lg sm:text-xl font-semibold mb-4"
              >
                Office Hours
              </AosText>
              <div className="space-y-2 text-muted text-sm sm:text-base">
                <AosText as="p" delay={80}>
                  {OFFICE_HOURS.weekday}
                </AosText>
                <AosText as="p" delay={120}>
                  {OFFICE_HOURS.saturday}
                </AosText>
                <AosText as="p" delay={160}>
                  {OFFICE_HOURS.sunday}
                </AosText>
              </div>
            </div>
          </ScrollAnimation>
        </div>

        <ScrollAnimation delay={80} variant="scale">
          <div className="bg-panel p-6 sm:p-8 rounded-xl backdrop-blur-sm">
            <AosText
              as="h3"
              delay={40}
              className="text-lg sm:text-xl font-semibold mb-6 text-fg"
            >
              Send a Message
            </AosText>

            <form
              onSubmit={handleSubmit}
              className="space-y-5 sm:space-y-6"
              noValidate
            >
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

              {submitStatus === "success" && (
                <div className="p-4 bg-green-500/10 border border-green-500/20 rounded-lg text-green-400 text-sm">
                  Your email client should open with the message ready to send.
                  If it didn&apos;t, email me at{" "}
                  <a
                    href={`mailto:${CONTACT_INFO.email}`}
                    className="underline hover:text-green-300"
                  >
                    {CONTACT_INFO.email}
                  </a>
                  .
                </div>
              )}

              <button
                type="submit"
                className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-cta text-cta rounded-lg font-medium hover:bg-cta-hover transition-colors text-sm sm:text-base"
              >
                <Send className="w-4 h-4" />
                Send Message
              </button>
            </form>
          </div>
        </ScrollAnimation>
      </div>
    </div>
  );
};

export default Contact;
