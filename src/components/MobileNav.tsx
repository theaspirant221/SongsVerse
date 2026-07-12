"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, Compass, Library, Heart } from "lucide-react";

const items = [
  { href: "/", icon: Home, label: "Home" },
  { href: "/search", icon: Compass, label: "Discover" },
  { href: "/library", icon: Library, label: "Library" },
  { href: "/liked", icon: Heart, label: "Liked" },
];

export default function MobileNav() {
  const pathname = usePathname();
  return (
    <nav className="md:hidden fixed bottom-[84px] left-2 right-2 z-20 glass-strong rounded-2xl px-2 py-2">
      <div className="flex items-center justify-around">
        {items.map(({ href, icon: Icon, label }) => {
          const active = pathname === href || (href !== "/" && pathname.startsWith(href));
          return (
            <Link
              key={href}
              href={href}
              className={`flex flex-col items-center gap-0.5 px-3 py-1.5 rounded-xl transition-all ${
                active
                  ? "text-white bg-gradient-to-b from-blue-500/20 to-purple-700/10"
                  : "text-indigo-300/60"
              }`}
            >
              <Icon className="w-5 h-5" strokeWidth={active ? 2.5 : 2} />
              <span className="text-[10px] font-semibold">{label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
