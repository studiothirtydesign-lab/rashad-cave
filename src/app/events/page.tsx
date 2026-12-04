import type { Metadata } from "next";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { EventsExplorer } from "@/components/events-explorer";
import { faqs } from "@/lib/content";

export const metadata: Metadata = {
  title: "Events",
  description:
    "Monthly neighborhood meetings and the published community calendar for Rashad Cave in Houston.",
};

export default function EventsPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <p className="text-sm font-semibold tracking-[0.16em] text-brand-red uppercase">
        Calendar
      </p>
      <h1 className="mt-2 max-w-2xl font-heading text-5xl text-balance">
        Where Houston neighbors already gather
      </h1>
      <p className="mt-4 max-w-2xl text-lg leading-8 text-foreground/80">
        Super neighborhood meetings run every month across Sunnyside, Crestmont
        Park, Third Ward, and MacGregor. One-time dates from the published
        calendar stay here so you can see the work that already happened.
      </p>
      <div className="mt-10">
        <EventsExplorer />
      </div>
      <section className="mt-16 max-w-3xl">
        <h2 className="font-heading text-3xl">Questions</h2>
        <Accordion className="mt-4">
          {faqs.map((faq) => (
            <AccordionItem key={faq.q} value={faq.q}>
              <AccordionTrigger className="font-heading text-lg hover:no-underline">
                {faq.q}
              </AccordionTrigger>
              <AccordionContent className="text-base leading-7 text-muted-foreground">
                {faq.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </section>
    </div>
  );
}
