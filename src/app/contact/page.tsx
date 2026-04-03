"use client";

import React from "react";
import ContactHero from "@/components/contact/ContactHero";
import ContactForm from "@/components/contact/ContactForm";
import ContactCTA from "@/components/contact/ContactCTA";
import FAQSection from "@/components/contact/FAQSection";
import CTASection from "@/components/common/CTASection";
import contactData from "@/data/contact.json";
import NewsletterSection from "@/components/blogs/NewsletterSection";

export default function ContactPage() {
  const { footerCTA } = contactData;

  return (
    <>
      <ContactHero />
      <ContactForm />
      <NewsletterSection 
        bgColor="bg-primary-navy" 
      />
      <FAQSection page="contact" />
      <CTASection 
        title={footerCTA.title}
        description={footerCTA.description}
        buttonText={footerCTA.button}
        buttonLink="/branches"
      />
    </>
  );
}
