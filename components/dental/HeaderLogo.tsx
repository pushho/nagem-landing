import Image from "next/image";
import Link from "next/link";

const plate = "rounded-lg bg-nagem-gold/80";

export function HeaderLogo() {
  return (
    <Link
      href="/dental"
      aria-label="Nagem Clinic home"
      className="shrink-0"
    >
      <Image
        src="/nagem-logo-mark.png"
        alt=""
        width={80}
        height={80}
        priority
        className={`h-10 w-10 object-contain p-1 sm:hidden ${plate}`}
      />
      <Image
        src="/nagem-logo.png"
        alt=""
        width={160}
        height={40}
        priority
        className={`hidden h-10 w-auto sm:block ${plate}`}
      />
    </Link>
  );
}
