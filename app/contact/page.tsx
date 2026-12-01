import type { Metadata } from "next";
import { ContactPage } from "../components/contact-page";

export const metadata: Metadata = {
  title: "Let's Connect — Aditya Pathade",
};

export default function ContactRoutePage() {
  return <ContactPage />;
}
