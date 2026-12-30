import type { Metadata } from "next";
import { PlaceholderPage } from "@/components/ui/placeholder-page";

export const metadata: Metadata = {
  title: "Work",
};

export default function WorkPage() {
  return (
    <PlaceholderPage
      title="Work"
      subtitle="Selected digital products and case studies"
    />
  );
}
