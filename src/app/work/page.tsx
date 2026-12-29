import type { Metadata } from "next";
import { PlaceholderPage } from "@/components/PlaceholderPage";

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
