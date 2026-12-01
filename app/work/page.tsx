import type { Metadata } from "next";
import { WorkPage } from "../components/work-page";

export const metadata: Metadata = {
  title: "Selected Work — Aditya Pathade",
};

export default function WorkIndexPage() {
  return <WorkPage />;
}
