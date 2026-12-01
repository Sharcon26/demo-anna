import { Logo } from "@/components/logo";
import Link from "next/link";

export default function NotFound() {
  return (
    <main className="wrap flex min-h-screen flex-col justify-center py-24">
      <Logo locale="en" />
      <h1 className="display mt-10 max-w-xl text-5xl md:text-7xl">This page is not on the map.</h1>
      <p className="mt-4 max-w-md text-warm">The address does not match a treatment, a price or the clinic.</p>
      <Link href="/" className="btn mt-8 w-fit">
        Back to the house
      </Link>
    </main>
  );
}
