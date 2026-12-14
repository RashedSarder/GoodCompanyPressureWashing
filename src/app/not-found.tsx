import Link from "next/link";
import { Phone } from "lucide-react";
import { SprayMark } from "@/components/brand";
import { site } from "@/lib/site";

export default function NotFound() {
  return (
    <section className="py-24 sm:py-32">
      <div className="container-site max-w-2xl text-center">
        <SprayMark className="mx-auto h-8 w-14 text-brand-600" />
        <p className="mt-6 font-display text-sm font-bold tracking-[0.18em] text-brand-600 uppercase">Page not found</p>
        <h1 className="mt-3 text-4xl font-extrabold tracking-tight sm:text-5xl">This page got washed away.</h1>
        <p className="mt-5 text-lg text-ink-600">
          The page you&apos;re looking for doesn&apos;t exist or has moved. Let&apos;s get you back on track.
        </p>
        <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
          <Link href="/" className="btn btn-primary btn-lg">
            Back to Home
          </Link>
          <a href={site.phone.href} className="btn btn-outline btn-lg">
            <Phone className="h-5 w-5" aria-hidden="true" />
            {site.phone.display}
          </a>
        </div>
      </div>
    </section>
  );
}
