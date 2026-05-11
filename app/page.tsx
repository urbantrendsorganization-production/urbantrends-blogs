import Image from "next/image";
import Link from "next/link";
import { getPosts } from "@/lib/api";
import { BlogList } from "@/components/blog-list";

export default async function Home() {
  const allPosts = await getPosts();
  const latestPosts = allPosts.slice(0, 3);

  return (
    <div className="flex flex-col min-h-screen bg-white dark:bg-zinc-950">
      {/* Hero Section: The "Urban Masthead" */}
      <section className="relative flex flex-col items-center justify-center py-24 px-6 overflow-hidden lg:py-40">
        {/* Architectural Background */}
        <div className="absolute inset-0 z-0">
          <Image
            src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=2400"
            alt="Glass skyscraper reflecting the city"
            fill
            sizes="100vw"
            className="object-cover opacity-90 grayscale-[0.3]"
            priority
          />
          {/* High-Contrast Overlay */}
          <div className="absolute inset-0 bg-gradient-to-r from-white via-white/80 to-transparent dark:from-zinc-950 dark:via-zinc-950/80 dark:to-transparent" />
        </div>
        
        <main className="relative z-20 flex w-full max-w-7xl flex-col items-center lg:flex-row lg:justify-between gap-12">
          <div className="flex flex-col items-center gap-8 text-center lg:items-start lg:text-left lg:w-3/5">
            <div className="flex items-center gap-3">
              <span className="h-1 w-12 bg-[#0055ff]" />
              <span className="text-sm font-bold tracking-[0.2em] text-[#0055ff] uppercase">
                Volume 01: Modernity
              </span>
            </div>
            
            <h1 className="text-6xl font-black font-audiowide leading-[0.9] tracking-tighter text-black dark:text-zinc-50 sm:text-7xl lg:text-9xl uppercase">
              Urban <br />
              <span className="text-zinc-400 dark:text-zinc-600">Trends</span>
            </h1>

            <p className="max-w-md text-xl font-merriweather leading-relaxed text-zinc-700 dark:text-zinc-300 font-medium">
              Documenting the <span className="underline decoration-[#0055ff] decoration-4 underline-offset-4">architectural shift </span> and the digital infrastructure of tomorrow&apos;s metropolises.
            </p>

            <div className="flex flex-col gap-4 sm:flex-row w-full sm:w-auto mt-4">
              <Link
                href="/blogs"
                className="group flex h-16 items-center justify-center rounded-none bg-black px-12 text-white transition-all hover:bg-[#0055ff] dark:bg-white dark:text-black dark:hover:bg-[#0055ff] dark:hover:text-white font-bold text-lg uppercase tracking-widest"
              >
                Enter Archive
              </Link>
            </div>
          </div>

          {/* Abstract Structural Detail - Fixed Image Source and Container */}
          <div className="relative hidden lg:block lg:w-1/3 h-[600px] shadow-[-20px_20px_0px_0px_rgba(0,85,255,1)] bg-zinc-200 dark:bg-zinc-800">
             <Image 
                src="https://images.unsplash.com/photo-1470723710355-95304d8aece4?auto=format&fit=crop&q=80&w=1200"
                alt="Modern structural architecture"
                fill
                sizes="(max-width: 1024px) 100vw, 33vw"
                className="object-cover"
                loading="eager"
             />
             <div className="absolute inset-0 border-[1px] border-white/20 pointer-events-none" />
          </div>
        </main>
      </section>

      {/* Blog Feed Header */}
      <section className="container mx-auto px-6 py-24 max-w-7xl">
        <div className="mb-16 flex flex-col items-center border-b border-zinc-200 dark:border-zinc-800 pb-12">
          <h2 className="text-xs font-black tracking-[0.5em] text-zinc-400 uppercase mb-4">Latest Dispatches</h2>
          <div className="flex items-center gap-8 font-iceberg">
            <div className="hidden md:block h-[1px] w-32 bg-zinc-200 dark:bg-zinc-800" />
            <h3 className="text-4xl font-bold tracking-tight text-zinc-900 dark:text-white">Curated Perspectives</h3>
            <div className="hidden md:block h-[1px] w-32 bg-zinc-200 dark:bg-zinc-800" />
          </div>
        </div>

        {latestPosts.length > 0 ? (
          <BlogList posts={latestPosts} />
        ) : (
          <div className="py-20 text-center">
            <p className="text-zinc-500 italic">The city is being rendered... check back soon.</p>
          </div>
        )}
      </section>

      {/* Newsletter Section: Brutalist Style */}
      <section className="bg-zinc-100 dark:bg-zinc-900 py-24 px-6 border-t border-zinc-200 dark:border-zinc-800">
        <div className="container mx-auto max-w-4xl text-center">
          <h2 className="text-4xl font-black uppercase tracking-tighter mb-6 dark:text-white">Stay Informed</h2>
          <p className="text-zinc-600 dark:text-zinc-400 mb-10 text-lg max-w-lg mx-auto">
            Get deep-dives into urban planning and smart-city tech sent to your terminal weekly.
          </p>
          <form className="flex flex-col sm:flex-row gap-0 max-w-lg mx-auto border-2 border-black dark:border-white shadow-[8px_8px_0px_0px_rgba(0,85,255,1)]">
            <input 
              type="email" 
              placeholder="EMAIL@ADDRESS.COM" 
              className="px-6 py-4 bg-transparent text-black dark:text-white focus:outline-none flex-1 font-bold tracking-widest uppercase text-sm"
            />
            <button className="px-10 py-4 bg-black text-white dark:bg-white dark:text-black font-black uppercase tracking-widest hover:bg-[#0055ff] dark:hover:bg-[#0055ff] dark:hover:text-white transition-colors">
              Join
            </button>
          </form>
        </div>
      </section>
    </div>
  );
}