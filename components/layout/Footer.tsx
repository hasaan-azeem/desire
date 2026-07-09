import Link from "next/link";
import { Phone, Mail, Clock, MapPin } from "lucide-react";
import {
  FaFacebookF,
  FaInstagram,
  FaWhatsapp,
  FaYoutube,
  FaTiktok,
} from "react-icons/fa";

const treatments = [
  "Laser Hair Removal",
  "Hydra Facial",
  "Botox",
  "Lip Fillers",
  "Hair Treatment",
  "Skin Whitening",
];

const quickLinks = [
  { title: "Home", href: "/" },
  { title: "Treatments", href: "/treatments" },
  { title: "About", href: "/about" },
  { title: "Blog", href: "/blog" },
  { title: "Contact", href: "/contact" },
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-linear-to-b from-white to-rose-50">
      <div className="absolute -left-40 top-20 h-96 w-96 rounded-full bg-pink-200/20 blur-[150px]" />
      <div className="absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-rose-300/20 blur-[150px]" />

      <div className="relative -mt-10 mx-auto max-w-7xl px-5 py-12 md:px-6 md:py-18">
        {/* ================= Map Section ================= */}
        <div className="">
          <div className="mb-8 flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-sm font-medium uppercase tracking-[0.3em] text-rose-500">
                Visit Us
              </p>

              <h3 className="mt-2 font-serif text-3xl text-neutral-900">
                Find Our Clinic
              </h3>

              <p className="mt-3 max-w-2xl text-neutral-600">
                Visit Desire Aesthetics for personalized consultations and
                advanced aesthetic treatments in a comfortable and luxurious
                environment.
              </p>
            </div>

            <Link
              href="https://maps.google.com/?q=Desiresthetics+Clinic+Skt"
              target="_blank"
              className="inline-flex items-center gap-2 rounded-full border border-rose-300 px-6 py-3 font-medium text-rose-500 transition hover:bg-rose-500 hover:text-white"
            >
              <MapPin size={18} />
              Open in Google Maps
            </Link>
          </div>

          <div className="overflow-hidden rounded-[32px] border border-rose-100 shadow-2xl">
            <iframe
              title="Desire Aesthetics Clinic"
              src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d3364.0970445002586!2d74.5431887!3d32.523555!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x391eebc3c3e69c17%3A0xd9509bf1c08d7bdc!2sDesiresthetics%20Clinic%20Skt!5e0!3m2!1sen!2s!4v1782468356880!5m2!1sen!2s"
              className="h-75 w-full md:h-112.5"
              loading="lazy"
              style={{ border: 0 }}
              allowFullScreen
              referrerPolicy="strict-origin-when-cross-origin"
            />
          </div>
        </div>

        <div className="mt-20 grid grid-cols-1 gap-12 md:grid-cols-2 xl:grid-cols-5">
          {/* Brand */}
          <div className="xl:col-span-2">
            <h3 className="font-serif text-2xl md:text-3xl text-neutral-900">
              Desire Aesthetics
            </h3>

            <p className="mt-5 max-w-md leading-7 text-neutral-600">
              Enhancing beauty, boosting confidence and improving lives with
              advanced aesthetic treatments delivered by experienced
              professionals.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              {[
                <FaInstagram key="ig" />,
                <FaFacebookF key="fb" />,
                <FaYoutube key="yt" />,
                <FaTiktok key="tt" />,
              ].map((icon, i) => (
                <Link
                  key={i}
                  href="#"
                  className="rounded-full border border-rose-200 bg-white p-3 transition hover:bg-rose-500 hover:text-white"
                >
                  {icon}
                </Link>
              ))}
            </div>
          </div>

          {/* Quick Links */}

          <div>
            <h4 className="mb-5 text-lg font-semibold text-neutral-900">
              Quick Links
            </h4>

            <ul className="space-y-3">
              {quickLinks.map((item) => (
                <li key={item.title}>
                  <Link
                    href={item.href}
                    className="text-neutral-600 transition hover:text-rose-500"
                  >
                    {item.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Treatments */}
          <div>
            <h4 className="mb-5 text-lg font-semibold text-neutral-900">
              Treatments
            </h4>

            <ul className="space-y-3">
              {treatments.map((item) => (
                <li key={item}>
                  <Link
                    href={`/treatments/${item
                      .toLowerCase()
                      .replaceAll(" ", "-")}`}
                    className="text-neutral-600 transition hover:text-rose-500"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact + Map */}
          <div>
            <h4 className="mb-5 text-lg font-semibold text-neutral-900">
              Contact Us
            </h4>

            <div className="space-y-5">
              <div className="flex items-start gap-3">
                <Phone className="mt-1 shrink-0 text-rose-500" size={18} />
                <span className="text-neutral-600">+92 300 1234567</span>
              </div>

              <div className="flex items-start gap-3">
                <Mail className="mt-1 shrink-0 text-rose-500" size={18} />
                <span className="break-all text-neutral-600">
                  info@desireaesthetics.pk
                </span>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="mt-1 shrink-0 text-rose-500" size={18} />
                <div className="text-neutral-600">
                  Mon – Sat
                  <br />
                  10:00 AM – 8:00 PM
                </div>
              </div>

              <Link
                href="https://wa.me/923001234567"
                target="_blank"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-rose-300 px-5 py-3 text-sm font-medium text-rose-500 transition hover:bg-rose-500 hover:text-white sm:w-auto"
              >
                <FaWhatsapp />
                WhatsApp Us
              </Link>
            </div>
          </div>
        </div>
      </div>
      <div className="mx-auto mt-12 max-w-7xl px-5 md:px-6">
        <div className="border-t border-rose-100 py-8">
          <div className="flex flex-col items-center justify-between gap-5 text-center text-sm text-neutral-500 md:flex-row">
            <p>
              © {new Date().getFullYear()} Desire Aesthetics. All rights
              reserved.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-6">
              <Link
                href="/privacy-policy"
                className="transition hover:text-rose-500"
              >
                Privacy Policy
              </Link>

              <Link
                href="/terms-and-conditions"
                className="transition hover:text-rose-500"
              >
                Terms & Conditions
              </Link>

              <Link href="/sitemap" className="transition hover:text-rose-500">
                Sitemap
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
