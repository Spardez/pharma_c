import React from "react";
import Link from "next/link";
import { Phone, MapPin, Globe, Mail } from "lucide-react";
import data from "@/data/home.json";
import Image from "next/image";

const Footer = () => {
  const { footer } = data;

  const socialIcons = {
    instagram: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
      </svg>
    ),
    linkedin: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M20.447 20.452H16.9v-5.569c0-1.328-.027-3.037-1.85-3.037-1.852 0-2.136 1.445-2.136 2.939v5.667H9.367V9h3.4v1.561h.049c.474-.9 1.633-1.85 3.358-1.85 3.593 0 4.256 2.365 4.256 5.438v6.303zM5.337 7.433a2.063 2.063 0 1 1 0-4.126 2.063 2.063 0 0 1 0 4.126zM6.89 20.452H3.783V9H6.89v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      </svg>
    ),
    facebook: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
      </svg>
    ),
  };

  /* ─── Shared contact list (used in both layouts) ─── */
  const ContactList = () => (
    <ul className="space-y-5">
      <li className="flex items-start group">
        <div className="w-10 h-10 flex items-center justify-center rounded-full bg-white/5 group-hover:bg-primary-blue/20 transition-colors mr-4 shrink-0">
          <Phone className="w-5 h-5 text-white" />
        </div>
        <Link href={`tel:${footer.contact.phone}`} className="text-white/70 group-hover:text-white transition-colors pt-2">
          {footer.contact.phone}
        </Link>
      </li>
      <li className="flex items-start group">
        <div className="w-10 h-10 flex items-center justify-center rounded-full bg-white/5 group-hover:bg-primary-blue/20 transition-colors mr-4 shrink-0">
          <Mail className="w-5 h-5 text-white" />
        </div>
        <a href={`mailto:${footer.contact.email}`} className="text-white/70 group-hover:text-white transition-colors pt-2">
          {footer.contact.email}
        </a>
      </li>
      <li className="flex items-start group">
        <div className="w-10 h-10 flex items-center justify-center rounded-full bg-white/5 group-hover:bg-primary-blue/20 transition-colors mr-4 shrink-0">
          <MapPin className="w-5 h-5 text-white" />
        </div>
        <span className="text-white/70 group-hover:text-white transition-colors pt-2 leading-relaxed">
          {footer.contact.address}
        </span>
      </li>
    </ul>
  );

  return (
    <footer className="bg-primary-navy pt-20 pb-10 text-white font-outfit">
      <div className="max-w-8xl mx-auto px-6 lg:px-16">
        <div className="hidden lg:grid grid-cols-2 gap-16 lg:gap-4">

          {/* Left Section */}
          <div className="space-y-4">
            <div className="space-y-6">
              <Link href="/" className="inline-block">
                <Image
                  src={footer.logo}
                  alt="Pharm C Logo"
                  width={160}
                  height={50}
                  className="object-contain"
                  priority
                />
              </Link>
              <p className="text-white/80 text-base leading-relaxed max-w-lg">
                {footer.description}
              </p>
            </div>

            <div className="flex items-center space-x-6">
              {footer.socials.map((social, index) => (
                <a
                  key={index}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white hover:text-primary-blue transition-all duration-300"
                  aria-label={social.name}
                >
                  {socialIcons[social.name as keyof typeof socialIcons]}
                </a>
              ))}
            </div>

            <div className="space-y-2">
              <div className="relative w-full">
                <Image
                  src="/express.webp"
                  alt="Free Express Delivery"
                  width={100}
                  height={80}
                  className="object-contain"
                />
              </div>

              <div className="flex items-center space-x-2">
                <Image
                  src="/toll.png"
                  alt="Toll Free"
                  width={45}
                  height={45}
                  className="object-contain"
                />
                <Link 
                  href={`tel:${footer.contact.tollFree}`} 
                  className="text-lg font-semibold tracking-wide hover:text-primary-blue transition-colors"
                >
                  {footer.contact.tollFree}
                </Link>
              </div>
            </div>
          </div>

          {/* Right Section */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-12 lg:gap-2">
            {footer.links.map((linkGroup, index) => (
              <div key={index} className="space-y-6">
                <h3 className="text-lg font-bold text-white tracking-wide">
                  {linkGroup.title}
                </h3>
                <ul className="space-y-4">
                  {linkGroup.items.map((item, itemIndex) => (
                    <li key={itemIndex}>
                      <Link
                        href={item.href}
                        className="text-white/70 hover:text-white transition-colors duration-200"
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}

            <div className="space-y-6">
              <h3 className="text-lg font-bold text-white tracking-wide">Contact</h3>
              <ContactList />
            </div>
          </div>
        </div>

        {/* ════════════════════════════════════════
            MOBILE LAYOUT  (below lg)
        ════════════════════════════════════════ */}
        <div className="lg:hidden space-y-10">

          {/* Logo + description */}
          <div className="space-y-6">
            <Link href="/" className="inline-block">
              <Image src={footer.logo} alt="Pharm C Logo" width={140} height={45} className="object-contain" priority />
            </Link>
            <p className="text-white/80 text-sm leading-relaxed">
              {footer.description}
            </p>
          </div>

          {/* Social icons */}
          <div className="flex items-center space-x-5">
            {footer.socials.map((social, index) => (
              <a key={index} href={social.url} target="_blank" rel="noopener noreferrer"
                className="text-white hover:text-primary-blue transition-all duration-300" aria-label={social.name}>
                {socialIcons[social.name as keyof typeof socialIcons]}
              </a>
            ))}
          </div>

          {/* Delivery banner + toll-free */}
          <div className="space-y-3">
            <Image src="/express.webp" alt="Free Express Delivery" width={90} height={70} className="object-contain" />
            <div className="flex items-center space-x-2">
              <Image src="/toll.png" alt="Toll Free" width={38} height={38} className="object-contain" />
              <Link 
                href={`tel:${footer.contact.tollFree}`} 
                className="text-base font-semibold tracking-wide hover:text-primary-blue transition-colors"
              >
                {footer.contact.tollFree}
              </Link>
            </div>
          </div>

          {/* Links grid */}
          <div className="grid grid-cols-2 gap-8">
            {footer.links.map((linkGroup, index) => (
              <div key={index} className="space-y-4">
                <h3 className="text-base font-bold text-white tracking-wide">{linkGroup.title}</h3>
                <ul className="space-y-3">
                  {linkGroup.items.map((item, itemIndex) => (
                    <li key={itemIndex}>
                      <Link href={item.href} className="text-white/70 hover:text-white text-sm transition-colors duration-200">
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Contact section */}
          <div className="space-y-6">
            <h3 className="text-base font-bold text-white tracking-wide">Contact</h3>
            <ContactList />
          </div>
        </div>

        {/* ── Bottom bar (shared) ── */}
        <div className="mt-10 pt-4 border-t border-white/10">
          <p className="text-sm text-white/50">
            {new Date().getFullYear()} Pharm C. All rights reserved
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
