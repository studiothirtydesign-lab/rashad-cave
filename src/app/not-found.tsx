import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "cn";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-xl px-4 py-24 text-center sm:px-6">
      <p className="text-sm font-semibold tracking-[0.16em] text-brand-red uppercase">
        Missing page
      </p>
      <h1 className="mt-3 font-heading text-5xl">That page is not on this site.</h1>
      <p className="mt-4 text-muted-foreground">
        The meetings, the calendar, and the note to Rashad are still here.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link href="/" className={cn(buttonVariants(), "h-11 px-5")}>
          Back home
        </Link>
        <Link
          href="/events"
          className={cn(buttonVariants({ variant: "outline" }), "h-11 bg-card px-5")}
        >
          See the calendar
        </Link>
      </div>
    </div>
  );
}
