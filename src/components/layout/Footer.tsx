import React from "react";
import Link from "next/link";
import { Phone, Mail, MapPin } from "lucide-react";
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
      <path d="M20.447 20.452H16.9v-5.569c0-1.328-.027-3.037-1.85-3.037-1.852 0-2.136 1.445-2.136 2.939v5.667H9.367V9h3.4v1.561h.049c.474-.9 1.633-1.85 3.358-1.85 3.593 0 4.256 2.365 4.256 5.438v6.303zM5.337 7.433a2.063 2.063 0 1 1 0-4.126 2.063 2.063 0 0 1 0 4.126zM6.89 20.452H3.783V9H6.89v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
    </svg>
    ),
  };

  return (
    <footer className="bg-primary-navy pt-16 pb-8 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 pb-12 border-b border-white/10">
          {/* Brand Column */}
          <div className="space-y-6 col-span-2 md:col-span-1 lg:col-span-1">
            <Link href="/" className="inline-block">
              <Image
                src={footer.logo}
                alt="Pharma-C Logo"
                width={140}
                height={40}
                className="object-contain"
                priority
              />
            </Link>
            <p className="text-white text-sm leading-relaxed max-w-xs">
              {footer.description}
            </p>
            <div className="flex space-x-4">
              {footer.socials.map((social, index) => (
                <a
                  key={index}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 flex items-center justify-center rounded-full bg-white/10 text-white hover:bg-primary-blue hover:text-white transition-all"
                  aria-label={social.name}
                >
                  {socialIcons[social.name as keyof typeof socialIcons]}
                </a>
              ))}
            </div>
          </div>

          {/* Links Columns */}
          {footer.links.map((linkGroup, index) => (
            <div key={index} className="space-y-6">
              <h3 className="text-sm font-bold text-white uppercase tracking-wider">
                {linkGroup.title}
              </h3>
              <ul className="space-y-4">
                {linkGroup.items.map((item, itemIndex) => (
                  <li key={itemIndex}>
                    <Link
                      href={item.href}
                      className="text-sm text-white hover:text-white transition-colors"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Contact Column */}
          <div className="space-y-6 col-span-2 md:col-span-1 lg:col-span-1">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider">
              Contact us
            </h3>
            <ul className="space-y-4">
              <li className="flex items-start">
                <Phone className="w-5 h-5 text-white mr-3 shrink-0" />
                <span className="text-sm text-white">{footer.contact.phone}</span>
              </li>
              <li className="flex items-start">
                <Mail className="w-5 h-5 text-white mr-3 shrink-0" />
                <span className="text-sm text-white">{footer.contact.email}</span>
              </li>
              <li className="flex items-start">
                <MapPin className="w-5 h-5 text-white mr-3 shrink-0" />
                <span className="text-sm text-white">{footer.contact.address}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          <p className="text-xs text-white">
            © {new Date().getFullYear()} Pharma-C. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
