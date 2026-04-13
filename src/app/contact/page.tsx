import type { Metadata } from "next";
import ContactContent from "./ContactContent";

export const metadata: Metadata = {
  title: "Contact Us — The Pressure King | Murfreesboro, TN",
  description:
    "Get a free pressure washing quote from The Pressure King in Murfreesboro, TN. Call (615) 516-9933 or fill out our contact form. Fast response, no obligations.",
};

export default function ContactPage() {
  return <ContactContent />;
}
