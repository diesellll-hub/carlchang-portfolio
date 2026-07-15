import Link from "next/link";
import { profile } from "@/data/profile";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 py-8">
      <div className="section-shell flex flex-col gap-4 text-sm text-white/54 md:flex-row md:items-center md:justify-between">
        <p>
          {profile.name} © {year}. Built with Next.js.
        </p>
        <div className="flex flex-wrap gap-4">
          <Link href={profile.linkedin} className="transition hover:text-white">
            LinkedIn
          </Link>
          <Link href={`mailto:${profile.email}`} className="transition hover:text-white">
            Email
          </Link>
        </div>
      </div>
    </footer>
  );
}
