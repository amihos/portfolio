import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-3xl px-5 py-32 text-center">
      <h1 className="font-display text-4xl font-bold">Page not found</h1>
      <Link href="/" className="mt-6 inline-block font-display text-link underline underline-offset-2">Back to the home page</Link>
    </div>
  );
}
