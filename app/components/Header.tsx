import Link from "next/link";

export function Header() {
  return (
    <div className="h-12 w-screen flex items-center align-middle fixed top-0 z-10 text-xl font-serif font-semibold p-5 bg-background border-b border-accent-light">
      <Link href="/">rachel koh</Link>
    </div>
  );
}
