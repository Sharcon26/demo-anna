import { href, type Locale } from "@/lib/locale";
import Link from "next/link";

export function Logo({ locale }: { locale: Locale }) {
  return (
    <Link href={href(locale)} className="logo">
      MED YOU SPA
    </Link>
  );
}
