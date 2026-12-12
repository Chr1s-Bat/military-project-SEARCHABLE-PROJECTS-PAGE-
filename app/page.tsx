import Link from "next/link";

export default function Home() {
  return (
    <main>
      <p className="tag">Command Center</p>
      <h1>Christian G. Babatuan</h1>
      <p>BSIT-3, Section 2</p>
      <Link href="/projects">View operations →</Link>
    </main>
  );
}
