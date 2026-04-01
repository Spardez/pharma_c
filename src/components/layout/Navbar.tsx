"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ChevronDown, Menu, X, ArrowRight } from "lucide-react";
import data from "@/data/home.json";
import Image from "next/image";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const { header } = data;

  const toggleDropdown = (label: string) => {
    setActiveDropdown(activeDropdown === label ? null : label);
  };

  // Add scroll lock when mobile menu is open
  React.useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  return (
    <div className="fixed top-4 md:top-6 left-0 w-full z-50 px-4 md:px-6 lg:px-8 pointer-events-none">
      <header className="max-w-7xl mx-auto bg-white/90 md:bg-white/90 backdrop-blur-md rounded-2xl md:rounded-xl shadow-2xl shadow-black/5 pointer-events-auto border border-gray-100/50">
        <div className="px-4 md:px-6 sm:px-8">
          <div className="flex justify-between items-center h-16 md:h-18">
            {/* Logo */}
            <div className="flex-shrink-0 flex items-center gap-2">
              <Link href="/" className="flex items-center gap-1">
                  <Image src={header.logo} alt="Logo" width={90} height={90} className="w-auto h-10 md:h-14 object-contain" />
              </Link>
            </div>
 
            {/* Desktop Navigation */}
            <nav className="hidden lg:flex space-x-8 items-center">
              {header.nav.map((item: any, index: number) => (
                <div key={index} className="relative group">
                  {item.dropdown ? (
                    <div className="flex items-center text-[13px] font-semibold text-primary-navy hover:text-primary-blue transition-colors py-8 cursor-pointer">
                      {item.label}
                      <ChevronDown className="ml-1 w-3.5 h-3.5 opacity-50 transition-transform group-hover:rotate-180" />
                      {/* Dropdown Menu */}
                      <div className="absolute top-[85%] left-1/2 -translate-x-1/2 w-56 bg-white border border-gray-100 rounded-2xl shadow-2xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 transform origin-top -translate-y-2 group-hover:translate-y-0 z-[100]">
                        <div className="py-3 px-2">
                          {item.dropdown.map((subItem: any, subIndex: number) => (
                            <Link
                              key={subIndex}
                              href={subItem.href}
                              className="block px-4 py-3 text-[13px] font-semibold text-text-secondary hover:bg-primary-blue/5 hover:text-primary-blue rounded-xl transition-colors"
                            >
                              {subItem.label}
                            </Link>
                          ))}
                        </div>
                      </div>
                    </div>
                  ) : (
                    <Link
                      href={item.href}
                      className="text-[13px] font-semibold text-primary-navy hover:text-primary-blue transition-colors py-2"
                    >
                      {item.label}
                    </Link>
                  )}
                </div>
              ))}
            </nav>
 
            {/* CTA Button */}
            <div className="hidden lg:block">
              <Link href="/branches" className="bg-primary-navy text-white px-5 py-2.5 rounded-xl text-[12px] font-bold hover:bg-primary-blue transition-all flex items-center gap-2 shadow-lg shadow-primary-navy/20 active:scale-95 group">
                {header.cta}
                <div className="w-5 h-5 rounded-full bg-primary-blue flex items-center justify-center group-hover:bg-white group-hover:text-primary-blue transition-colors">
                  <ArrowRight className="w-3 h-3" strokeWidth={3} />
                </div>
              </Link>
            </div>
 
            {/* Mobile menu button */}
            <div className="lg:hidden flex items-center">
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="w-10 h-10 flex items-center justify-center rounded-xl text-primary-navy hover:bg-black/5 transition-colors"
              >
                {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>
 
        {/* Mobile Menu */}
        <div className={`lg:hidden ${isOpen ? "max-h-[90vh] border-t border-gray-100" : "max-h-0"} overflow-y-auto bg-white transition-all duration-500 ease-in-out`}>
          <div className="px-6 py-7 space-y-6">
            {header.nav.map((item: any, index: number) => (
              <div key={index}>
                {item.dropdown ? (
                  <div className="space-y-1">
                    <button 
                      onClick={() => toggleDropdown(item.label)}
                      className="flex items-center justify-between w-full text-[18px] font-bold text-primary-navy hover:text-primary-blue transition-colors group"
                    >
                      <span>{item.label}</span>
                      <ChevronDown className={`w-5 h-5 opacity-40 transition-transform ${activeDropdown === item.label ? 'rotate-180 opacity-100 text-primary-blue' : ''}`} />
                    </button>
                    <div className={`overflow-hidden transition-all duration-300 ease-in-out ${activeDropdown === item.label ? 'max-h-96 opacity-100 mt-4' : 'max-h-0 opacity-0'}`}>
                      <div className="pl-4 space-y-4 border-l-2 border-primary-blue/10">
                        {item.dropdown.map((subItem: any, subIndex: number) => (
                          <Link
                            key={subIndex}
                            href={subItem.href}
                          className="block text-[16px] font-semibold text-text-secondary hover:text-primary-blue"
                            onClick={() => setIsOpen(false)}
                          >
                            {subItem.label}
                          </Link>
                        ))}
                      </div>
                    </div>
                  </div>
                ) : (
                  <Link
                    href={item.href}
                    className="block text-[18px] font-bold text-primary-navy hover:text-primary-blue transition-colors"
                    onClick={() => setIsOpen(false)}
                  >
                    {item.label}
                  </Link>
                )}
              </div>
            ))}
            <div className="pt-4">
              <Link 
                href="/branches" 
                className="w-full bg-primary-navy text-white px-6 py-4 rounded-xl font-bold hover:bg-primary-blue transition-colors flex items-center justify-center gap-3"
                onClick={() => setIsOpen(false)}
              >
                {header.cta}
                <ArrowRight className="w-5 h-5" />
              </Link>
            </div>
          </div>
        </div>
      </header>
    </div>
  );
};

export default Navbar;
