import Link from "next/link";

export default function NotFound() {
  return (
    <main>
      <h1>Operation not found</h1>
      <Link href="/projects">← Back to all operations</Link>
    </main>
  );
}
