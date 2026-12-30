export const PHONE = "+2349017275183";

export const whatsappUrl = (message: string) =>
  `https://wa.me/${PHONE.replace("+", "")}?text=${encodeURIComponent(message)}`;

// e.g. bookingUrl("a weight loss session")
export const bookingUrl = (what = "a session") =>
  whatsappUrl(
    `Hello, I would like to book ${what} with you. Please let me know your availability. Thank you.`,
  );
