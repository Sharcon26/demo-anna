import { Logo } from "@/components/logo";
import Link from "next/link";

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-screen max-w-3xl flex-col justify-center px-6">
      <Logo locale="en" />
      <h1 className="mt-10 text-5xl font-extralight tracking-tight">This page is not on the map.</h1>
      <p className="mt-4 text-mist">The address does not match a treatment, a price or the clinic.</p>
      <Link href="/" className="mt-8 text-[12px] uppercase tracking-[0.18em] underline">
        Back to the house
      </Link>
    </main>
  );
}
