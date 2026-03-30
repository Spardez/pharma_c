"use client";

import React from "react";
import { Phone, Globe, MapPin, Send, ArrowRight } from "lucide-react";
import contactData from "@/data/contact.json";

const ContactForm = () => {
  const { contactInfo, form } = contactData;

  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="container max-w-7xl mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start">
          {/* Left Column: Contact Info */}
          <div className="space-y-8 md:space-y-12 text-center lg:text-left">
            <div>
              <h2 className="text-3xl md:text-5xl font-bold text-primary-navy font-plus-jakarta mb-4 md:mb-6">
                {contactInfo.title}
              </h2>
              <p className="text-text-secondary font-satoshi leading-relaxed max-w-md mx-auto lg:mx-0 text-base md:text-lg">
                {contactInfo.description}
              </p>
            </div>
 
            <div className="space-y-8 md:space-y-10">
              {/* Phone Section */}
              <div className="space-y-4 md:space-y-5">
                <h3 className="text-lg md:text-xl font-bold text-primary-navy font-plus-jakarta">
                  {contactInfo.phone.label}
                </h3>
                <div className="space-y-3">
                  {contactInfo.phone.numbers.map((num, idx) => (
                    <div key={idx} className="flex items-center justify-center lg:justify-start gap-4 text-text-secondary font-satoshi text-base md:text-lg">
                      <Phone className="w-5 h-5 text-primary-blue shrink-0" />
                      <span>{num}</span>
                    </div>
                  ))}
                </div>
              </div>
 
              {/* Website Section */}
              <div className="space-y-4 md:space-y-5">
                <h3 className="text-lg md:text-xl font-bold text-primary-navy font-plus-jakarta">
                  {contactInfo.website.label}
                </h3>
                <div className="flex items-center justify-center lg:justify-start gap-4 text-text-secondary font-satoshi text-base md:text-lg">
                  <Globe className="w-5 h-5 text-primary-blue shrink-0" />
                  <span>{contactInfo.website.url}</span>
                </div>
              </div>
 
              {/* Visit Section */}
              <div className="space-y-4 md:space-y-5">
                <h3 className="text-lg md:text-xl font-bold text-primary-navy font-plus-jakarta">
                  {contactInfo.visit.label}
                </h3>
                <div className="flex items-start justify-center lg:justify-start gap-4 text-text-secondary font-satoshi text-base md:text-lg">
                  <MapPin className="w-5 h-5 text-primary-blue mt-1 shrink-0" />
                  <span className="max-w-xs">{contactInfo.visit.address}</span>
                </div>
              </div>
            </div>
          </div>
 
          {/* Right Column: Form */}
          <div className="p-1 pb-10">
            <form className="space-y-5 md:space-y-6">
              {/* Name Field */}
              <div className="space-y-2">
                <label className="text-xs md:text-sm font-semibold text-primary-navy font-plus-jakarta">
                  {form.fields.name}
                </label>
                <input 
                  type="text" 
                  className="w-full px-4 md:px-5 py-3 md:py-4 bg-gray-50 rounded-xl border border-transparent focus:border-primary-blue focus:bg-white outline-none transition text-sm md:text-base"
                  placeholder={form.fields.name}
                />
              </div>
 
              {/* Email and Phone Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 md:gap-6">
                <div className="space-y-2">
                  <label className="text-xs md:text-sm font-semibold text-primary-navy font-plus-jakarta">
                    {form.fields.email}
                  </label>
                  <input 
                    type="email" 
                    className="w-full px-4 md:px-5 py-3 md:py-4 bg-gray-50 rounded-xl border border-transparent focus:border-primary-blue focus:bg-white outline-none transition text-sm md:text-base"
                    placeholder={form.fields.email}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs md:text-sm font-semibold text-primary-navy font-plus-jakarta">
                    {form.fields.phone}
                  </label>
                  <input 
                    type="tel" 
                    className="w-full px-4 md:px-5 py-3 md:py-4 bg-gray-50 rounded-xl border border-transparent focus:border-primary-blue focus:bg-white outline-none transition text-sm md:text-base"
                    placeholder={form.fields.phone}
                  />
                </div>
              </div>
 
              {/* Message Field */}
              <div className="space-y-2">
                <label className="text-xs md:text-sm font-semibold text-primary-navy font-plus-jakarta">
                  {form.fields.message}
                </label>
                <textarea 
                  rows={4}
                  className="w-full px-4 md:px-5 py-3 md:py-4 bg-gray-50 rounded-xl border border-transparent focus:border-primary-blue focus:bg-white outline-none transition resize-none text-sm md:text-base"
                  placeholder={form.fields.placeholder}
                />
              </div>
 
              {/* Submit Button */}
              <button 
                type="submit"
                className="w-full sm:w-auto flex items-center justify-center gap-3 bg-primary-navy text-white px-8 py-4 rounded-xl font-bold font-plus-jakarta hover:bg-opacity-90 transition group shadow-lg"
              >
                {form.submit}
                <div className="w-6 h-6 bg-primary-blue rounded-full flex items-center justify-center transition-transform group-hover:translate-x-1">
                  <ArrowRight className="w-3 h-3 text-white" />
                </div>
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactForm;
