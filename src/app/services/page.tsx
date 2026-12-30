import type { Metadata } from "next";
import { PlaceholderPage } from "@/components/ui/placeholder-page";

export const metadata: Metadata = {
  title: "Services",
};

export default function ServicesPage() {
  return (
    <PlaceholderPage
      title="Services"
      subtitle="Strategy, design, and engineering capabilities"
    />
  );
}
