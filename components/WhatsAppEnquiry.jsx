
"use client";

import "./WhatsAppEnquiry.scss";

export default function WhatsAppEnquiry({
  serviceName = "AMC Services",
  message,
  variant = "floating",
}) {
  const phoneNumber = "918652635995";

  const enquiryMessage =
    message ||
    `Hello, I am interested in ${serviceName} from LiaisonBank AMC. Please provide me with more details.`;

  const whatsappURL = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(
    enquiryMessage
  )}`;

  return (
    <a
      href={whatsappURL}
      target="_blank"
      rel="noopener noreferrer"
      className={`whatsapp-enquiry whatsapp-${variant}`}
      aria-label={`Enquire about ${serviceName} on WhatsApp`}
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 32 32"
        className="whatsapp-icon"
        aria-hidden="true"
      >
        <path
          fill="currentColor"
          d="M16 3C8.83 3 3 8.83 3 16c0 2.3.61 4.55 1.77 6.53L3 29l6.67-1.75A12.94 12.94 0 0 0 16 28c7.17 0 13-5.83 13-13S23.17 3 16 3Zm0 22.8c-1.99 0-3.94-.54-5.65-1.57l-.4-.24-3.96 1.04 1.06-3.86-.26-.42A10.76 10.76 0 0 1 5.2 16C5.2 10.05 10.05 5.2 16 5.2S26.8 10.05 26.8 16 21.95 25.8 16 25.8Zm5.9-8.05c-.32-.16-1.9-.94-2.2-1.05-.3-.11-.52-.16-.74.16-.22.32-.84 1.05-1.03 1.27-.19.21-.38.24-.7.08-.32-.16-1.36-.5-2.59-1.6-.96-.86-1.61-1.92-1.8-2.24-.19-.32-.02-.5.14-.66.14-.14.32-.38.48-.57.16-.19.21-.32.32-.54.11-.22.05-.4-.03-.57-.08-.16-.74-1.78-1.02-2.44-.27-.65-.55-.56-.74-.57h-.63c-.22 0-.57.08-.87.4-.3.32-1.14 1.11-1.14 2.7s1.17 3.13 1.33 3.35c.16.22 2.3 3.52 5.57 4.94.78.34 1.38.54 1.85.69.78.25 1.49.21 2.05.13.63-.1 1.9-.78 2.17-1.54.27-.76.27-1.41.19-1.54-.08-.13-.3-.21-.63-.38Z"
        />
      </svg>

      {variant !== "floating" && (
        <span>Enquire on WhatsApp</span>
      )}
    </a>
  );
}
