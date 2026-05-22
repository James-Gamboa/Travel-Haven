import Image from "next/image";
import Link from "next/link";

const footerSections = [
  {
    title: "Company",
    links: ["FAQ", "Contact Us", "About Us"],
  },
  {
    title: "Support",
    links: ["Traveler Resources", "Discover", "Booking"],
  },
  {
    title: "Places",
    links: ["All destinations", "Car hire", "Places of interest"],
  },
] as const;

export const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-info">
        {footerSections.map((section) => (
          <div key={section.title} className="footer-info__item">
            <span className="footer-info__item__title">{section.title}</span>
            <ul className="footer-info__item__list">
              {section.links.map((label) => (
                <li key={label}>
                  <Link href="#">{label}</Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="footer-social">
        <ul className="footer-social__list">
          <li>
            <Link href="#" aria-label="WhatsApp">
              <Image
                src="/img/icons/message-circle.svg"
                alt=""
                width={24}
                height={24}
              />
            </Link>
          </li>
          <li>
            <Link href="#" aria-label="Facebook">
              <Image
                src="/img/icons/facebook.svg"
                alt=""
                width={24}
                height={24}
              />
            </Link>
          </li>
          <li>
            <Link href="#" aria-label="Instagram">
              <Image
                src="/img/icons/instagram.svg"
                alt=""
                width={24}
                height={24}
              />
            </Link>
          </li>
        </ul>
      </div>
    </footer>
  );
};
