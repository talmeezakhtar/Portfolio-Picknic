import type { Metadata } from "next";
import { Album } from "@/components/plain/Album";

export const metadata: Metadata = {
  title: "Jasmine Kaur — plain version",
  description: "Jasmine Kaur's work, reach, experience and contact details at a glance.",
};

export default function Plain() {
  return <Album />;
}
