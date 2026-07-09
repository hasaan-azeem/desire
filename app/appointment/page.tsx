import Hero from "@/components/appointment/Hero";
import Booking from "@/components/home/Booking";
import FAQ from "@/components/layout/FAQ";
import { homeFAQs } from "@/data/faqs";

export default function Page() {
  return (
    <>
      <Hero />
      <Booking />
      <FAQ
        faqs={homeFAQs}
        title="Appointment"
        highlight="Questions"
        description="Find answers to the most common questions about booking a consultation."
      />
    </>
  );
}
