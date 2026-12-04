import Link from "next/link";
import { contact } from "@/lib/content";

export function SiteFooter() {
  return (
    <footer className="mt-20 border-t border-border bg-[#1b1326] text-[#f6f1e8]">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <div className="inline-flex rounded-2xl bg-[#f3eee4] px-3 py-2">
            <img
              src="/images/logo.png"
              alt="Rashad Cave"
              className="h-12 w-auto"
            />
          </div>
          <p className="mt-4 max-w-sm text-sm leading-6 text-[#f6f1e8]/75">
            Father, community leader, speaker, and businessman. Born and raised
            in Crestmont Park, working for a Houston where every neighborhood
            has a voice.
          </p>
        </div>
        <div>
          <p className="font-heading text-lg">Visit</p>
          <p className="mt-3 text-sm leading-6 text-[#f6f1e8]/75">
            {contact.location}
          </p>
          <a
            className="mt-2 inline-block text-sm underline decoration-[#e31b2c] underline-offset-4"
            href={`mailto:${contact.email}`}
          >
            {contact.email}
          </a>
        </div>
        <div>
          <p className="font-heading text-lg">Find him</p>
          <ul className="mt-3 space-y-2 text-sm">
            {contact.socials.map((social) => (
              <li key={social.href}>
                <a
                  href={social.href}
                  className="underline decoration-white/30 underline-offset-4 hover:decoration-[#e31b2c]"
                  target="_blank"
                  rel="noreferrer"
                >
                  {social.label}
                </a>
              </li>
            ))}
            <li>
              <Link href="/events" className="hover:underline">
                Monthly meetings
              </Link>
            </li>
            <li>
              <Link href="/get-involved" className="hover:underline">
                Get involved
              </Link>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <p className="mx-auto max-w-6xl px-4 py-4 text-xs text-[#f6f1e8]/55 sm:px-6">
          Rashad Cave · Houston. Meeting times are listed as published by each
          civic club.
        </p>
      </div>
    </footer>
  );
}
