// app/contact/page.tsx
import type { Metadata } from "next";
import ContactClient from "./ContactClient";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Have questions? Contact Vista Kids Dental for appointments, insurance questions, directions, and office hours.",
  alternates: { canonical: "/contact" },
};

export default function Contact() {
  return <ContactClient />;
}

