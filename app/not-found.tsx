import Link from "next/link";
import { Button } from "@/components/ui/button";

export const metadata = {
  title: "Page Not Found",
  description:
    "The page you are looking for does not exist. Return to Nu Dream Decors home.",
};

export default function NotFoundPage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-graphite px-4 text-center">
      <span className="font-numeric text-9xl font-bold leading-none text-chrome md:text-[12rem]">
        404
      </span>
      <h1 className="mt-4 font-heading text-3xl tracking-tight text-warm-white md:text-4xl">
        Page Not Found
      </h1>
      <p className="mt-4 max-w-md text-metallic">
        The page you are looking for does not exist or has been moved.
      </p>
      <Button
        asChild
        className="btn-liquid mt-8 bg-electric-blue px-8 text-white hover:bg-electric-blue-bright"
      >
        <Link href="/">Return Home</Link>
      </Button>
    </main>
  );
}
