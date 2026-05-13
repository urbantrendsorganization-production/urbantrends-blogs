"use client";

import Link from "next/link";
import Image from "next/image";
import { useAuth } from "@/components/auth-provider";

export function Navbar() {
  const { isLoggedIn, email, logout } = useAuth();

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-16 items-center justify-between px-4 md:px-8">
        <Link href="/" className="flex items-center space-x-3 group">
          <Image
            src="https://res.cloudinary.com/dvifkm1ex/image/upload/w_600,c_limit,e_trim/v1778419413/Urban_3_cnglcn.svg"
            alt="Urban Trends Logo"
            width={180}
            height={48}
            className="h-10 w-auto transition-transform group-hover:scale-105"
            priority
          />
          <span className="hidden font-quantico sm:inline-block border-l border-border pl-3 text-lg font-bold tracking-tight">
            urbantrends <span className="text-[#0055ff]">Blogs</span>
          </span>
        </Link>
        <nav className="flex items-center gap-6 text-sm font-medium">
          <Link
            href="/"
            className="transition-colors hover:text-foreground/80 text-foreground"
          >
            Home
          </Link>
          <Link
            href="/blogs"
            className="transition-colors hover:text-foreground/80 text-foreground"
          >
            Blogs
          </Link>

          {isLoggedIn ? (
            <div className="flex items-center gap-4">
              {email && (
                <span
                  className="hidden md:inline text-xs font-bold tracking-widest uppercase text-zinc-500 dark:text-zinc-400 max-w-[180px] truncate"
                  title={email}
                >
                  {email}
                </span>
              )}
              <button
                type="button"
                onClick={() => {
                  void logout();
                }}
                className="rounded-none border-2 border-black dark:border-white px-4 py-2 text-xs font-black uppercase tracking-widest text-black dark:text-white hover:bg-[#0055ff] hover:text-white hover:border-[#0055ff] transition-colors"
              >
                Logout
              </button>
            </div>
          ) : (
            <Link
              href="/login"
              className="rounded-none bg-black text-white dark:bg-white dark:text-black px-4 py-2 text-xs font-black uppercase tracking-widest hover:bg-[#0055ff] dark:hover:bg-[#0055ff] dark:hover:text-white transition-colors"
            >
              Login
            </Link>
          )}
        </nav>
      </div>
    </header>
  );
}
