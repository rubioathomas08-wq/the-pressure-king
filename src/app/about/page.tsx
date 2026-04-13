import type { Metadata } from "next";
import AboutContent from "./AboutContent";

export const metadata: Metadata = {
  title: "About Us — The Pressure King | Murfreesboro, TN",
  description:
    "Learn about The Pressure King — Murfreesboro's top-rated pressure washing team. 5-star rated with 59+ Google reviews. Professional, reliable, and locally owned.",
};

export default function AboutPage() {
  return <AboutContent />;
}
