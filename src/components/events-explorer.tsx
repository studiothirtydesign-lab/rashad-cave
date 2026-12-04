"use client";

import { useMemo, useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  calendarEvents,
  featuredEvents,
  isPast,
  mapsHref,
  meetings,
  type DatedEvent,
  type Meeting,
} from "@/lib/content";
import { cn } from "cn";

const filters = ["All", "Meetings", "Flyers", "2025 calendar"] as const;
type Filter = (typeof filters)[number];

function haystack(parts: Array<string | undefined>) {
  return parts.filter(Boolean).join(" ").toLowerCase();
}

function PastMark({ iso }: { iso: string }) {
  if (!isPast(iso)) return null;
  return (
    <span className="rounded-full bg-secondary px-2 py-0.5 text-xs font-medium text-foreground">
      Past
    </span>
  );
}

function MeetingCard({ meeting }: { meeting: Meeting }) {
  return (
    <article className="rounded-2xl bg-card p-5 ring-1 ring-foreground/10">
      <p className="text-xs font-medium tracking-wide text-primary uppercase">
        Every month
      </p>
      <h3 className="mt-2 font-heading text-xl leading-snug">{meeting.name}</h3>
      <p className="mt-3 text-sm font-medium">{meeting.when}</p>
      <p className="text-sm text-muted-foreground">{meeting.time}</p>
      {meeting.host ? (
        <p className="mt-2 text-sm">{meeting.host}</p>
      ) : null}
      {meeting.kind ? (
        <p className="text-sm text-muted-foreground">{meeting.kind}</p>
      ) : null}
      <a
        href={mapsHref(meeting.place)}
        className="mt-3 inline-block text-sm underline decoration-brand-red underline-offset-4"
        target="_blank"
        rel="noreferrer"
      >
        {meeting.place}
      </a>
    </article>
  );
}

function EventCard({ event }: { event: DatedEvent }) {
  return (
    <article className="overflow-hidden rounded-2xl bg-card ring-1 ring-foreground/10">
      {event.image ? (
        <img
          src={event.image}
          alt={event.alt ?? ""}
          className="aspect-[3/4] w-full object-cover"
        />
      ) : null}
      <div className="p-5">
        <div className="flex flex-wrap items-center gap-2">
          <p className="text-xs font-medium tracking-wide text-brand-red uppercase">
            {event.displayDate}
          </p>
          <PastMark iso={event.iso} />
        </div>
        <h3 className="mt-2 font-heading text-xl leading-snug">{event.title}</h3>
        <p className="mt-2 text-sm">{event.time}</p>
        <a
          href={mapsHref(event.place)}
          className="mt-1 inline-block text-sm text-muted-foreground underline decoration-foreground/20 underline-offset-4"
          target="_blank"
          rel="noreferrer"
        >
          {event.place}
        </a>
        {event.detail ? (
          <p className="mt-3 text-sm leading-6 text-muted-foreground">
            {event.detail}
          </p>
        ) : null}
      </div>
    </article>
  );
}

export function EventsExplorer() {
  const [filter, setFilter] = useState<Filter>("All");
  const [query, setQuery] = useState("");
  const needle = query.trim().toLowerCase();

  const visibleMeetings = useMemo(() => {
    if (filter === "Flyers" || filter === "2025 calendar") return [];
    return meetings.filter((meeting) =>
      haystack([meeting.name, meeting.when, meeting.time, meeting.place, meeting.host]).includes(
        needle,
      ),
    );
  }, [filter, needle]);

  const visibleFlyers = useMemo(() => {
    if (filter === "Meetings" || filter === "2025 calendar") return [];
    return featuredEvents.filter((event) =>
      haystack([event.title, event.place, event.displayDate, event.detail]).includes(
        needle,
      ),
    );
  }, [filter, needle]);

  const visibleCalendar = useMemo(() => {
    if (filter === "Meetings" || filter === "Flyers") return [];
    return calendarEvents.filter((event) =>
      haystack([event.title, event.place, event.displayDate, event.time]).includes(
        needle,
      ),
    );
  }, [filter, needle]);

  const total =
    visibleMeetings.length + visibleFlyers.length + visibleCalendar.length;

  return (
    <div>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <label className="sr-only" htmlFor="event-search">
          Search meetings and events
        </label>
        <Input
          id="event-search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search a neighborhood, place, or name"
          className="h-11 bg-card sm:max-w-sm"
        />
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter">
          {filters.map((item) => (
            <Button
              key={item}
              type="button"
              size="sm"
              variant={filter === item ? "default" : "outline"}
              className={cn("h-9 px-3", filter !== item && "bg-card")}
              aria-pressed={filter === item}
              onClick={() => setFilter(item)}
            >
              {item}
            </Button>
          ))}
        </div>
      </div>

      {total === 0 ? (
        <div className="mt-8 rounded-2xl border border-dashed border-border bg-card px-6 py-12 text-center">
          <p className="font-heading text-2xl">Nothing matches that search.</p>
          <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-muted-foreground">
            Try a neighborhood name such as Sunnyside, Crestmont, or Third Ward,
            or clear the filter.
          </p>
          <Button
            className="mt-5 h-10 px-4"
            variant="outline"
            onClick={() => {
              setQuery("");
              setFilter("All");
            }}
          >
            Show everything
          </Button>
        </div>
      ) : (
        <div className="mt-10 space-y-12">
          {visibleMeetings.length > 0 ? (
            <section>
              <h2 className="font-heading text-3xl">Monthly meetings</h2>
              <p className="mt-2 max-w-2xl text-sm leading-6 text-muted-foreground">
                These gatherings repeat. Times are listed the way each club
                published them.
              </p>
              <div className="mt-6 grid gap-4 md:grid-cols-2">
                {visibleMeetings.map((meeting) => (
                  <MeetingCard key={meeting.name} meeting={meeting} />
                ))}
              </div>
            </section>
          ) : null}
          {visibleFlyers.length > 0 ? (
            <section>
              <h2 className="font-heading text-3xl">Featured flyers</h2>
              <div className="mt-6 grid gap-4 md:grid-cols-2">
                {visibleFlyers.map((event) => (
                  <EventCard key={event.title} event={event} />
                ))}
              </div>
            </section>
          ) : null}
          {visibleCalendar.length > 0 ? (
            <section>
              <h2 className="font-heading text-3xl">2025 community calendar</h2>
              <p className="mt-2 max-w-2xl text-sm leading-6 text-muted-foreground">
                One-time events published on the original calendar.
              </p>
              <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {visibleCalendar.map((event) => (
                  <EventCard key={event.title} event={event} />
                ))}
              </div>
            </section>
          ) : null}
        </div>
      )}
    </div>
  );
}
