import { Phone, MapPin } from "lucide-react";
import { FaWhatsapp, FaInstagram } from "react-icons/fa";
import { company, navLinks } from "../../data/company";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-ink text-cream">
      <div className="section-padding pb-12">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          <div className="lg:col-span-1">
            <a href="#" className="inline-block mb-6">
              <span className="font-display text-3xl font-light tracking-wide">
                Fab
              </span>
              <span className="font-display text-sm text-gold tracking-[0.3em] uppercase ml-1">
                Interiors
              </span>
            </a>
            <p className="text-cream/60 text-sm leading-relaxed max-w-xs">
              Premium interior design studio in Kaloor, Kochi. Crafting beautiful
              spaces that feel like home for over 11 years.
            </p>
          </div>

          <div>
            <h3 className="text-xs tracking-[0.3em] uppercase text-gold mb-6">
              Navigation
            </h3>
            <ul className="space-y-3">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-cream/60 text-sm hover:text-gold transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs tracking-[0.3em] uppercase text-gold mb-6">
              Contact
            </h3>
            <ul className="space-y-4">
              <li>
                <a
                  href={`tel:${company.phone}`}
                  className="flex items-center gap-3 text-cream/60 text-sm hover:text-gold transition-colors"
                >
                  <Phone size={16} className="text-gold shrink-0" />
                  {company.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={`https://wa.me/${company.whatsapp}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-cream/60 text-sm hover:text-gold transition-colors"
                >
                  <FaWhatsapp size={16} className="text-gold shrink-0" />
                  WhatsApp
                </a>
              </li>
              <li className="flex items-center gap-3 text-cream/60 text-sm">
                <MapPin size={16} className="text-gold shrink-0" />
                {company.location}
              </li>
              <li>
                <a
                  href={company.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-cream/60 text-sm hover:text-gold transition-colors"
                >
                  <FaInstagram size={16} className="text-gold shrink-0" />
                  {company.instagramHandle}
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs tracking-[0.3em] uppercase text-gold mb-6">
              Credentials
            </h3>
            <div className="space-y-3 text-sm text-cream/60">
              <p>{company.experience} Years Experience</p>
              <p>{company.projects} Completed Projects</p>
              <p>
                {company.rating}★ Google Rating · {company.reviews} Reviews
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6 md:px-12 py-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-cream/40 text-xs text-center md:text-left">
            © {year} Fab Interiors. All rights reserved.
          </p>
          <p className="text-cream/30 text-xs text-center md:text-right max-w-md">
            Demo website concept created for presentation purposes only. Images
            belong to Fab Interiors.
          </p>
        </div>
      </div>
    </footer>
  );
}
