import Link from "next/link";
import Image from "next/image";

export function Navbar() {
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
          <Link href="/" className="transition-colors hover:text-foreground/80 text-foreground">
            Home
          </Link>
          <Link href="/blogs" className="transition-colors hover:text-foreground/80 text-foreground">
            Blogs
          </Link>
        </nav>
      </div>
    </header>
  );
}
