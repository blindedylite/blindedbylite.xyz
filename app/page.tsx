import Image from 'next/image';

export default function Home() {
  return (
    <main className="min-h-screen bg-white text-slate-900">
      <div className="mx-auto max-w-[1600px] px-6 py-8 sm:px-8">
        <header className="flex items-center justify-between gap-4">
          <div className="inline-flex items-center gap-3 rounded-full border border-slate-200 bg-white/80 px-4 py-2 text-sm font-semibold shadow-sm backdrop-blur-sm">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-950 text-white">W</div>
            Woolhorse
          </div>
          <nav className="flex items-center gap-4 text-sm font-medium text-slate-600">
            <a href="#work" className="rounded-full bg-slate-950 px-5 py-2 text-white transition hover:bg-slate-800">Work</a>
            <a href="#about" className="rounded-full px-5 py-2 transition hover:bg-slate-100">About</a>
          </nav>
          <a href="#contact" className="rounded-full border border-slate-200 px-5 py-2 text-sm font-semibold transition hover:bg-slate-50">Contact</a>
        </header>

        <div className="relative mt-12 overflow-hidden rounded-[2.5rem] border border-slate-200 bg-slate-950/5 shadow-2xl shadow-slate-900/5 sm:mt-16">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(255,255,255,0.16),_transparent_45%)]" />
          <div className="aspect-[16/9] sm:aspect-[3/1]">
            <Image
              src="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1600&q=80"
              alt="Blurred landscape"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 1600px"
            />
          </div>
          <div className="absolute inset-x-0 bottom-0 flex flex-wrap items-end justify-between gap-4 p-8 text-white sm:px-10">
            <div className="max-w-xl space-y-3 text-sm sm:text-base">
              <p className="font-semibold tracking-wide text-white/80">Woolhorse is a California-based designer.</p>
              <p className="text-xl font-semibold sm:text-2xl">This page is not complete and some links may not work.</p>
            </div>
            <div className="flex items-center gap-3 text-sm text-white/90">
              <span className="inline-flex h-11 items-center rounded-full bg-slate-950/70 px-4">work in progress</span>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
