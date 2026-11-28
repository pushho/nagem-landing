import Link from "next/link";

export default function Home() {
  return (
    <div className="flex min-h-svh items-center justify-center bg-nagem-cream px-6">
      <Link
        href="/dental"
        className="font-serif text-2xl text-nagem-ink underline-offset-4 transition hover:text-nagem-gold hover:underline"
      >
        Nagem Clinic - Dental
      </Link>
    </div>
  );
}
