import type { Metadata } from "next";
import { BeyondCodePage } from "../components/beyond-code-page";

export const metadata: Metadata = {
  title: "Beyond the Code — Aditya Pathade",
};

export default function BeyondCodeRoutePage() {
  return <BeyondCodePage />;
}
