import { CONTACT_INFO } from "@/config/contact";

export const whatsappLink = (text) =>
  `https://wa.me/${CONTACT_INFO.whatsapp}?text=${encodeURIComponent(text)}`;

export const validateContactForm = (data) => {
  const errors = {};
  if (!data.name?.trim() || data.name.trim().length < 2)
    errors.name = "Name must be at least 2 characters";
  if (!data.email?.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email))
    errors.email = "Enter a valid email address";
  if (!data.subject?.trim()) errors.subject = "Subject is required";
  if (!data.message?.trim() || data.message.trim().length < 10)
    errors.message = "Message must be at least 10 characters";
  return errors;
};
