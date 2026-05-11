"use client";

import React, { useState } from "react";
import { Phone, Globe, MapPin, Send, ArrowRight, Loader2 } from "lucide-react";
import Link from "next/link";
import contactData from "@/data/contact.json";
import { postData } from "@/lib/api";
import { toast } from "sonner";
import { motion } from "framer-motion";
import { PhoneInput } from 'react-international-phone';
import 'react-international-phone/style.css';

const ContactForm = () => {
  const { contactInfo, form } = contactData;
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    const toastId = toast.loading("Sending your enquiry...");

    try {
      const response = await postData("/enquiry/create", formData);
      if (response.status) {
        toast.success("Enquiry submitted successfully! We'll get back to you soon.", { id: toastId });
        setFormData({ name: "", email: "", phone: "", message: "" });
      } else {
        throw new Error(response.message || "Something went wrong.");
      }
    } catch (error: any) {
      console.error("Submission error:", error);
      toast.error(error.message || "Failed to submit enquiry. Please try again later.", { id: toastId });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="py-16 md:py-24 bg-white overflow-hidden">
      <div className="container max-w-7xl mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start">
          {/* Left Column: Contact Info */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="space-y-8 md:space-y-12 text-center lg:text-left"
          >
            <div>
              <h2 className="text-black font-plus-jakarta font-medium text-[32px] leading-[38px] sm:text-[36px] sm:leading-[44px] md:text-[38px] md:leading-[46px] lg:text-[40px] lg:leading-[48px] tracking-normal mb-4 md:mb-6">
                {contactInfo.title}
              </h2>
              <p className="text-black font-satoshi font-normal text-[16px] leading-[24px] sm:text-[18px] sm:leading-[26px] md:text-[20px] md:leading-[28px] tracking-normal max-w-md mx-auto lg:mx-0">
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
          </motion.div>
 
          {/* Right Column: Form */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="p-3 pb-10"
          >
            <form onSubmit={handleSubmit} className="space-y-5 md:space-y-6">
              {/* Name Field */}
              <div className="space-y-2">
                <label className="text-xs md:text-sm font-semibold text-primary-navy font-plus-jakarta">
                  {form.fields.name}
                </label>
                <input 
                  type="text" 
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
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
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 md:px-5 py-3 md:py-4 bg-gray-50 rounded-xl border border-transparent focus:border-primary-blue focus:bg-white outline-none transition text-sm md:text-base"
                    placeholder={form.fields.email}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs md:text-sm font-semibold text-primary-navy font-plus-jakarta">
                    {form.fields.phone}
                  </label>
                  <PhoneInput 
                    defaultCountry="ae"
                    value={formData.phone}
                    onChange={(phone) => setFormData({ ...formData, phone })}
                    className="w-full"
                    inputClassName="!w-full !px-4 md:!px-5 !py-3 md:!py-4 !bg-gray-50 !rounded-r-xl !border-transparent focus:!border-primary-blue focus:!bg-white !outline-none !transition !text-sm md:!text-base !font-satoshi !h-auto"
                    countrySelectorStyleProps={{
                      buttonClassName: "!bg-gray-50 !rounded-l-xl !border-transparent !h-full !px-3 hover:!bg-gray-100",
                    }}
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
                  required
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full px-4 md:px-5 py-3 md:py-4 bg-gray-50 rounded-xl border border-transparent focus:border-primary-blue focus:bg-white outline-none transition resize-none text-sm md:text-base"
                  placeholder={form.fields.placeholder}
                />
              </div>
 
              {/* Submit Button */}
              <button 
                type="submit"
                disabled={isSubmitting}
                className="w-full sm:w-auto flex items-center justify-center gap-3 bg-primary-navy text-white px-8 py-4 rounded-xl font-bold font-plus-jakarta hover:bg-opacity-90 transition group shadow-lg disabled:opacity-70 disabled:cursor-not-allowed"
              >
                {isSubmitting ? "Submitting..." : form.submit}
                <div className="w-6 h-6 bg-primary-blue rounded-full flex items-center justify-center transition-transform group-hover:translate-x-1">
                  {isSubmitting ? (
                    <Loader2 className="w-3 h-3 text-white animate-spin" />
                  ) : (
                    <ArrowRight className="w-3 h-3 text-white" />
                  )}
                </div>
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ContactForm;
