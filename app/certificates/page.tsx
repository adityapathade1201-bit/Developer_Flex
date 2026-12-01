import type { Metadata } from "next";
import { CertificateGallery } from "../components/certificate-gallery";

export const metadata: Metadata = {
  title: "Certificates & Learning — Aditya Pathade",
};

export default function CertificatesPage() {
  return <CertificateGallery />;
}
