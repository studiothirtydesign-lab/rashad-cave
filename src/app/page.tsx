import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import {
  contact,
  gallery,
  meetings,
  mission,
  pillars,
  record,
} from "@/lib/content";
import { cn } from "cn";

export default function HomePage() {
  return (
    <>
      <section className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-12 sm:px-6 lg:grid-cols-[1.15fr_0.85fr] lg:py-16">
        <div>
          <p className="text-sm font-semibold tracking-[0.18em] text-brand-red uppercase">
            #CaveCan
          </p>
          <h1 className="mt-3 max-w-xl font-heading text-5xl leading-[1.05] text-balance sm:text-6xl">
            Your champion for progress in Houston
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-8 text-foreground/80">
            Rashad Cave is a dedicated leader driven to empower communities and
            inspire change. With a commitment to integrity and progress, he
            works to address the needs of Houston. Together, we can build a
            brighter future for the city.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/get-involved"
              className={cn(buttonVariants({ size: "lg" }), "h-11 px-5")}
            >
              Get involved
            </Link>
            <Link
              href="/events"
              className={cn(
                buttonVariants({ variant: "outline", size: "lg" }),
                "h-11 bg-card px-5",
              )}
            >
              Monthly meetings
            </Link>
          </div>
          <p className="mt-6 text-sm text-muted-foreground">
            {contact.location}
            <span className="px-2 text-border">/</span>
            <a className="underline underline-offset-4" href={`mailto:${contact.email}`}>
              {contact.email}
            </a>
          </p>
        </div>
        <div className="relative mx-auto w-full max-w-md">
          <div className="absolute -top-4 -left-4 h-24 w-24 rounded-full border-[10px] border-brand-purple/80" />
          <div className="absolute -right-3 -bottom-3 h-28 w-28 rounded-full border-[10px] border-brand-red/80" />
          <img
            src="/images/portrait.jpg"
            alt="Rashad Cave standing outdoors in a navy suit and green tie, arms crossed."
            className="relative aspect-[3/4] w-full rounded-[2rem] object-cover object-top shadow-xl ring-1 ring-foreground/10"
          />
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid gap-px overflow-hidden rounded-3xl bg-border sm:grid-cols-3">
          {pillars.map((pillar, index) => (
            <article key={pillar.title} className="bg-card px-6 py-8">
              <p className="font-heading text-3xl text-brand-red">
                0{index + 1}
              </p>
              <h2 className="mt-3 font-heading text-2xl">{pillar.title}</h2>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">
                {pillar.body}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:items-center">
        <img
          src="/images/gallery-civic.jpg"
          alt="Rashad Cave standing outside a stone civic building with geometric metal doors."
          className="aspect-[3/2] w-full rounded-[2rem] object-cover ring-1 ring-foreground/10"
        />
        <div>
          <p className="text-sm font-semibold tracking-[0.16em] text-primary uppercase">
            Rashad Cave
          </p>
          <h2 className="mt-2 font-heading text-4xl text-balance">
            A leader for the people
          </h2>
          <div className="mt-5 space-y-4 text-base leading-7 text-foreground/85">
            <p>
              Father, community leader, speaker, businessman, and entrepreneur
              are words that describe Rashad Cave. He was born and raised in
              Crestmont Park by two loving parents, Charles and Susan Cave. At
              a young age he was pulled into civic life by their example. He
              stayed in his community and finished the Aviation Science Magnet
              Program at Sterling High School.
            </p>
            <p>
              Wanting to learn more, he left for Baton Rouge and attended
              Southern University A&M. There he joined the Alpha Sigma Chapter
              of Kappa Alpha Psi, became Guide Right of his chapter, and led
              volunteer work across the Baton Rouge area.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-[#1b1326] text-[#f6f1e8]">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
          <p className="text-sm font-semibold tracking-[0.16em] text-[#ffb4b8] uppercase">
            Our commitment
          </p>
          <h2 className="mt-2 max-w-2xl font-heading text-4xl text-balance">
            Vision and mission
          </h2>
          <p className="mt-4 max-w-2xl text-[#f6f1e8]/75">
            To create a thriving and united Houston where every voice is heard,
            opportunities are accessible, and communities flourish.
          </p>
          <div className="mt-10 grid gap-8 md:grid-cols-3">
            {mission.map((item) => (
              <article key={item.title}>
                <h3 className="font-heading text-2xl">{item.title}</h3>
                <p className="mt-3 text-sm leading-6 text-[#f6f1e8]/75">
                  {item.body}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <h2 className="font-heading text-4xl text-balance">
          Education, leadership, and community impact
        </h2>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {record.map((item) => (
            <article
              key={item.title}
              className="rounded-2xl bg-card p-6 ring-1 ring-foreground/10"
            >
              <h3 className="font-heading text-2xl">{item.title}</h3>
              <p className="mt-3 text-sm leading-6 text-muted-foreground">
                {item.body}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-4 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-sm font-semibold tracking-[0.16em] text-primary uppercase">
              Show up
            </p>
            <h2 className="mt-2 font-heading text-4xl">Ongoing meetings</h2>
          </div>
          <Link
            href="/events"
            className="text-sm font-medium underline decoration-brand-red underline-offset-4"
          >
            Full calendar
          </Link>
        </div>
        <ul className="mt-6 divide-y divide-border overflow-hidden rounded-2xl bg-card ring-1 ring-foreground/10">
          {meetings.map((meeting) => (
            <li
              key={meeting.name}
              className="grid gap-1 px-5 py-4 sm:grid-cols-[1.4fr_1fr_1fr] sm:items-baseline sm:gap-4"
            >
              <p className="font-medium">{meeting.name}</p>
              <p className="text-sm text-muted-foreground">
                {meeting.when}
                <span className="hidden sm:inline"> · </span>
                <span className="block sm:inline">{meeting.time}</span>
              </p>
              <p className="text-sm text-muted-foreground">{meeting.place}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <h2 className="font-heading text-4xl">Snapshots of progress</h2>
        <div className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-6">
          {gallery.map((photo, index) => (
            <figure
              key={photo.src}
              className={cn(
                "overflow-hidden rounded-2xl bg-card ring-1 ring-foreground/10",
                index < 3 && "md:col-span-2",
                index >= 3 && index < gallery.length - 1 && "md:col-span-3",
                index === gallery.length - 1 && "col-span-2 md:col-span-3",
              )}
            >
              <img
                src={photo.src}
                alt={photo.alt}
                className="aspect-[4/3] h-full w-full object-cover"
              />
            </figure>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-8 sm:px-6">
        <div className="overflow-hidden rounded-[2rem] bg-primary px-6 py-10 text-primary-foreground sm:px-10">
          <h2 className="max-w-xl font-heading text-4xl text-balance">
            Your voice matters. Join the work.
          </h2>
          <p className="mt-3 max-w-xl text-primary-foreground/85">
            Volunteer your time, come to a meeting, or help more people hear
            the mission.
          </p>
          <Link
            href="/get-involved"
            className={cn(
              buttonVariants({ variant: "secondary", size: "lg" }),
              "mt-6 h-11 px-5",
            )}
          >
            Get involved
          </Link>
        </div>
      </section>
    </>
  );
}
