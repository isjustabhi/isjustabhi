import { Contact } from "@/components/sections/Contact";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact Abhiram Varma.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return <Contact />;
}
