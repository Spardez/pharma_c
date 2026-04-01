"use client";

import React from "react";
import ContactHero from "@/components/contact/ContactHero";
import ContactForm from "@/components/contact/ContactForm";
import ContactCTA from "@/components/contact/ContactCTA";
import FAQSection from "@/components/contact/FAQSection";
import CTASection from "@/components/home/CTASection";
import contactData from "@/data/contact.json";

export default function ContactPage() {
  const { footerCTA } = contactData;

  return (
    <>
      <ContactHero />
      <ContactForm />
      <ContactCTA />
      <FAQSection page="contact" />
      <CTASection 
        title={footerCTA.title}
        description={footerCTA.description}
        buttonText={footerCTA.button}
        bgColor="bg-primary-blue"
      />
    </>
  );
}
