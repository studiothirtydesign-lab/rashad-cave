export const contact = {
  email: "rashadcave@gmail.com",
  location: "Houston, TX 77051",
  socials: [
    { label: "Facebook", href: "https://facebook.com/rashad.cave" },
    { label: "Instagram", href: "https://www.instagram.com/caveforhouston/" },
    { label: "TikTok", href: "https://www.tiktok.com/@1caveforhouston" },
  ],
} as const;

export const interests = [
  "Volunteer",
  "Attend events",
  "Donate",
  "Spread the word",
  "Other",
] as const;

export const pillars = [
  {
    title: "Community growth",
    body: "Empowering neighborhoods and youth for a brighter future.",
  },
  {
    title: "Progress for Houston",
    body: "Together, we can create meaningful change and a stronger community.",
  },
  {
    title: "Trusted leader",
    body: "A proven record of delivering results with integrity and respect. Rashad Cave is dedicated to serving the community with experience you can rely on.",
  },
] as const;

export const mission = [
  {
    title: "Empowering communities",
    body: "Strengthening neighborhoods through direct communication, true civic engagement, and an equal distribution of resources.",
  },
  {
    title: "Driving positive change",
    body: "Implementing solutions that address real community needs for every age group and gender.",
  },
  {
    title: "Leading with integrity",
    body: "Building infrastructures that can be trusted and fostered for years to come.",
  },
] as const;

export const record = [
  {
    title: "Academic achievements",
    body: "Rashad Cave finished at Southern University A&M with an undergraduate degree in business marketing and a master’s in social science, with a concentration in political science.",
  },
  {
    title: "Leadership and career growth",
    body: "Rashad has used his leadership across corporate work, community organizations, and political PACs, which led him to upper management in local government. His work as a community influencer has been a bridge between Houston’s constituents and city officials.",
  },
  {
    title: "Community commitment",
    body: "Since 2012, Rashad has kept his work in and around the City of Houston. He works with youth to instill hope and pride in their community. Revitalizing low-income neighborhoods and resolving community issues are his passion. He intends to serve the people in front of him with integrity, respect, and pride.",
  },
] as const;

export type Meeting = {
  name: string;
  when: string;
  time: string;
  place: string;
  host?: string;
  kind?: string;
};

export const meetings: Meeting[] = [
  {
    name: "South Acres / Crestmont Park & Minnetex SN 76/77",
    when: "2nd Wednesday of every month",
    time: "6:00 PM – 7:30 PM",
    place:
      "Sunnyside Health and Multi-Service Center, 4410 Reed Rd, Houston, TX 77051",
  },
  {
    name: "Greater Third Ward SN 67",
    when: "3rd Thursday of every month",
    time: "6:00 AM – 7:30 PM",
    place: "Eldorado Ballroom, 2310 Elgin St, Houston, TX 77004",
    host: "Ken Rodgers, President",
    kind: "In person",
  },
  {
    name: "MacGregor SN 83",
    when: "3rd Thursday of every month",
    time: "6:30 AM – 8:00 PM",
    place: "Eldorado Ballroom, 2310 Elgin St, Houston, TX 77004",
    host: "Tomaro Bell, President",
    kind: "In person",
  },
  {
    name: "Sunnyside SN 71",
    when: "4th Thursday of every month",
    time: "6:00 AM – 7:30 PM",
    place:
      "Sunnyside Health and Multi-Service Center, 4410 Reed Rd, Houston, TX 77051",
    host: "Melanie Young, President",
    kind: "In person",
  },
  {
    name: "Crestmont Park Civic Club",
    when: "1st Tuesday of every month",
    time: "7:00 AM – 8:00 PM",
    place: "Crestmont Park",
    host: "Charles Cave, President",
  },
];

export type DatedEvent = {
  title: string;
  iso: string;
  displayDate: string;
  time: string;
  place: string;
  detail?: string;
  image?: string;
  alt?: string;
};

export const featuredEvents: DatedEvent[] = [
  {
    title: "Easter Egg Hunt 2026",
    iso: "2026-04-04",
    displayDate: "Saturday, April 4, 2026",
    time: "Free entry",
    place: "Crestmont Park",
    detail: "A community egg hunt at Crestmont Park.",
    image: "/images/easter-egg-hunt.jpg",
    alt: "Flyer for the Easter Egg Hunt 2026 at Crestmont Park on Saturday, April 4, marked free entry.",
  },
  {
    title: "Krewe of Porus Mardi Gras Ball",
    iso: "2026-01-31",
    displayDate: "Saturday, January 31, 2026",
    time: "8:00 PM – 1:00 AM",
    place: "The Thompson Hotel, 1717 Allen Parkway, Houston",
    detail:
      "Houston’s inaugural Krewe of Porus ball. Black tie. Reservations and questions: brandon_forker@yahoo.com.",
    image: "/images/mardi-gras-ball.jpg",
    alt: "Flyer for the Krewe of Porus Mardi Gras Ball on January 31, 2026, 8 PM to 1 AM at The Thompson Hotel.",
  },
];

export const calendarEvents: DatedEvent[] = [
  {
    title: "Community Town Hall Meeting",
    iso: "2025-02-15",
    displayDate: "February 15, 2025",
    time: "6:00 PM – 8:00 PM",
    place: "Crestmont Park Community Center",
  },
  {
    title: "Youth Empowerment Workshop",
    iso: "2025-03-10",
    displayDate: "March 10, 2025",
    time: "10:00 AM – 2:00 PM",
    place: "Sterling High School Auditorium",
  },
  {
    title: "Neighborhood Cleanup Drive",
    iso: "2025-03-30",
    displayDate: "March 30, 2025",
    time: "9:00 AM – 1:00 PM",
    place: "Crestmont Park, Houston, TX",
  },
  {
    title: "District D Business Networking Mixer",
    iso: "2025-04-20",
    displayDate: "April 20, 2025",
    time: "5:30 PM – 8:30 PM",
    place: "Downtown Houston Civic Center",
  },
  {
    title: "Health & Wellness Fair",
    iso: "2025-05-12",
    displayDate: "May 12, 2025",
    time: "10:00 AM – 4:00 PM",
    place: "Houston Community Health Center",
  },
  {
    title: "District D Leadership Summit",
    iso: "2025-07-15",
    displayDate: "July 15, 2025",
    time: "9:00 AM – 4:00 PM",
    place: "Houston Convention Center",
  },
];

export const faqs = [
  {
    q: "What is Rashad Cave’s vision for District D?",
    a: "Rashad aims to revitalize neighborhoods, empower youth, and foster unity through community-driven initiatives.",
  },
  {
    q: "How can I get involved in community events?",
    a: "You can volunteer, attend events, or support the work by spreading the word. Send a note from the Get Involved page and say how you want to help.",
  },
  {
    q: "How can I contact Rashad Cave directly?",
    a: "Email rashadcave@gmail.com, or come to one of the monthly neighborhood meetings listed on the Events page.",
  },
] as const;

export const gallery = [
  {
    src: "/images/gallery-civic.jpg",
    alt: "Rashad Cave standing outside a stone civic building with geometric metal doors.",
    wide: true,
  },
  {
    src: "/images/gallery-podium.jpg",
    alt: "Rashad Cave speaking at an outdoor podium under a tent, with balloons on the building behind him.",
  },
  {
    src: "/images/gallery-gathering.jpg",
    alt: "Rashad Cave speaking into a microphone at a crowded indoor community gathering.",
    wide: true,
  },
  {
    src: "/images/gallery-6.jpg",
    alt: "Rashad Cave addressing neighbors seated at tables in a community meeting room.",
  },
  {
    src: "/images/gallery-2.jpg",
    alt: "Rashad Cave with Houston police officers on a tree-lined path during a community outing.",
  },
  {
    src: "/images/gallery-4.jpg",
    alt: "Rashad Cave speaking with residents seated in a circle at a neighborhood meeting.",
  },
  {
    src: "/images/gallery-5.jpg",
    alt: "Rashad Cave seated beside neighbors and a Houston police officer at a public meeting.",
  },
] as const;

export function isPast(iso: string, now = new Date()) {
  const end = new Date(`${iso}T23:59:59`);
  return end.getTime() < now.getTime();
}

export function mapsHref(place: string) {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(place)}`;
}
