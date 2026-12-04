import type { Metadata } from "next";
import { ContactForm } from "@/components/contact-form";
import { contact } from "@/lib/content";

export const metadata: Metadata = {
  title: "Get involved",
  description:
    "Volunteer, attend a meeting, or write Rashad Cave in Houston at rashadcave@gmail.com.",
};

const ways = [
  {
    title: "Volunteer your time",
    body: "Bring a skill, a Saturday, or a habit of showing up. Neighborhood work runs on people who keep coming back.",
  },
  {
    title: "Attend events",
    body: "The monthly civic meetings are open. Start with the one closest to your neighborhood.",
  },
  {
    title: "Spread the word",
    body: "Tell a neighbor about the next meeting. The mission travels farther when someone they trust says it.",
  },
  {
    title: "Support the work",
    body: "If you want to contribute resources, say so in a note. Nothing on this page takes a payment.",
  },
];

export default function GetInvolvedPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
        <div>
          <p className="text-sm font-semibold tracking-[0.16em] text-brand-red uppercase">
            Get involved
          </p>
          <h1 className="mt-2 font-heading text-5xl text-balance">
            Shape the future with the people already in the room
          </h1>
          <p className="mt-4 text-lg leading-8 text-foreground/80">
            Your voice matters. Take the first step toward the work happening
            in Crestmont Park, Sunnyside, Third Ward, and the rest of Houston.
          </p>
          <dl className="mt-8 space-y-4 text-sm">
            <div>
              <dt className="font-medium">Location</dt>
              <dd className="text-muted-foreground">{contact.location}</dd>
            </div>
            <div>
              <dt className="font-medium">Email</dt>
              <dd>
                <a
                  className="underline underline-offset-4"
                  href={`mailto:${contact.email}`}
                >
                  {contact.email}
                </a>
              </dd>
            </div>
          </dl>
          <img
            src="/images/gallery-4.jpg"
            alt="Rashad Cave speaking with residents seated in a circle at a neighborhood meeting."
            className="mt-8 aspect-[4/3] w-full rounded-[2rem] object-cover ring-1 ring-foreground/10"
          />
        </div>
        <div id="message" className="scroll-mt-28">
          <h2 className="font-heading text-3xl">Send a message</h2>
          <p className="mt-2 mb-6 text-sm leading-6 text-muted-foreground">
            Tell Rashad how you want to help. Preparing the note opens your own
            email app. The message is not saved on this site.
          </p>
          <ContactForm />
        </div>
      </div>
      <section className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {ways.map((way) => (
          <article
            key={way.title}
            className="rounded-2xl bg-card p-5 ring-1 ring-foreground/10"
          >
            <h2 className="font-heading text-2xl">{way.title}</h2>
            <p className="mt-2 text-sm leading-6 text-muted-foreground">
              {way.body}
            </p>
          </article>
        ))}
      </section>
    </div>
  );
}
