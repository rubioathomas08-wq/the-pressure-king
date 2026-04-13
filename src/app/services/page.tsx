import type { Metadata } from "next";
import ServicesContent from "./ServicesContent";

export const metadata: Metadata = {
  title: "Our Services — The Pressure King | Murfreesboro, TN",
  description:
    "Pressure washing services for homes and businesses in Murfreesboro, TN. House washing, driveway cleaning, deck and fence restoration, roof washing, and commercial pressure washing.",
};

export default function ServicesPage() {
  return <ServicesContent />;
}
