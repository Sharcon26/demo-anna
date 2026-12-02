import { href, type Locale } from "@/lib/locale";
import Image from "next/image";
import Link from "next/link";

export function Logo({
  locale,
  variant = "header",
}: {
  locale: Locale;
  variant?: "header" | "footer" | "plain" | "on-dark";
}) {
  const mark = (
    <span className={`logo logo--${variant}`}>
      <Image
        src="/brand/med-you-spa-logo.png"
        alt="MED YOU SPA"
        width={848}
        height={469}
        className="logo-img"
        priority={variant === "header"}
        unoptimized
      />
    </span>
  );

  if (variant === "plain" || variant === "on-dark") {
    return mark;
  }

  return (
    <Link href={href(locale)} className="logo-link" aria-label="MED YOU SPA">
      {mark}
    </Link>
  );
}
