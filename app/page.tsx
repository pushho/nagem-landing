import Link from "next/link";

export default function AdsIndexPage() {
  return (
    <div className="flex min-h-svh items-center justify-center bg-nagem-cream px-6">
      <ul className="space-y-3 text-center">
        <li>
          <Link
            href="/dental-clinic-dubai/"
            className="font-serif text-2xl text-nagem-ink underline-offset-4 transition hover:text-nagem-gold hover:underline"
          >
            Dental Clinic Dubai
          </Link>
        </li>
      </ul>
    </div>
  );
}
