"use client";

import { SectionHeader } from "@/components/ui/SectionHeader";
import { Accordion } from "@/components/ui/Accordion";

const faqItems = [
  {
    question: "What are your delivery hours?",
    answer:
      "We deliver Monday through Sunday from 11:00 AM to 11:00 PM. Our lunch rush deal is available 11:00 AM – 2:00 PM on weekdays. Orders placed after 10:30 PM may be scheduled for the next day.",
  },
  {
    question: "Do you offer gluten-free or vegan options?",
    answer:
      "Yes! We offer gluten-free crusts and several vegan-friendly pizzas with dairy-free cheese. Look for the 🌱 icon on our menu or ask our team when ordering.",
  },
  {
    question: "How long does delivery usually take?",
    answer:
      "Most orders arrive within 30 minutes! During peak hours (Friday & Saturday evenings), it may take up to 45 minutes. You'll get real-time tracking once your pizza leaves our oven.",
  },
  {
    question: "Can I customize my pizza toppings?",
    answer:
      "Absolutely! Choose from 50+ toppings to build your dream pizza. Add extra cheese (we encourage it!), swap sauces, or go half-and-half. The possibilities are deliciously endless.",
  },
  {
    question: "Do you cater for parties and events?",
    answer:
      "We love a good pizza party! Order our Family Feast Bundle or contact us for custom catering packages for birthdays, office lunches, and game nights. 24-hour notice is appreciated for large orders.",
  },
  {
    question: "What is your refund policy?",
    answer:
      "Not happy with your order? Contact us within 30 minutes of delivery and we'll make it right — whether that's a remake, credit, or full refund. Your cheesy happiness is our priority!",
  },
];

export function FAQ() {
  return (
    <section className="bg-background px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-3xl">
        <SectionHeader
          badge="❓ Got Questions?"
          title="Frequently Asked"
          highlight="Questions"
          description="Everything you need to know about ordering, delivery, and getting maximum cheese."
        />
        <Accordion items={faqItems} />
      </div>
    </section>
  );
}
