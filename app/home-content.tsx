export const HomeContent = () => (
  <div className="min-h-screen flex items-start justify-center px-6 pt-6 pb-16 sm:px-10 lg:px-16 bg-slate-100 text-slate-900">
    <div className="w-full max-w-4xl space-y-8">
      <header className="flex flex-col gap-4 rounded-full border border-slate-200 bg-white/90 p-4 shadow-sm backdrop-blur-sm sm:flex-row sm:items-center sm:justify-between">
        <div className="inline-flex items-center gap-3">
          <div className="relative h-11 w-11 overflow-hidden rounded-full border border-slate-200 shadow-lg">
            <img src="/randompfp.jpg" alt="Profile" className="h-full w-full object-cover" />
          </div>
          <span className="font-semibold text-slate-900">Blindedbylite</span>
        </div>
        <nav className="flex items-center gap-3 justify-center">
          <a href="#Experience" className="rounded-full bg-slate-950 px-5 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-slate-800">Work</a>
          <a href="#about" className="rounded-full px-5 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-100">About</a>
        </nav>
        <a href="#contact" className="self-start rounded-full border border-slate-200 bg-white px-5 py-2 text-sm font-semibold text-slate-900 transition hover:bg-slate-50 sm:self-auto">Contact</a>
      </header>

      <main className="relative overflow-hidden rounded-[3rem] border border-slate-200 bg-slate-950 shadow-[0_40px_120px_-50px_rgba(15,23,42,0.25)]">
        <img src="/Car.png.png" alt="Hero image" className="h-[520px] w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/10 to-transparent"></div>
        <div className="absolute inset-x-0 bottom-0 px-6 py-6 sm:px-10">
          <div className="flex flex-col gap-3 text-white sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm font-semibold">I am a UK Based Developer!</p>
            <p className="text-sm text-white/90">I finished this yet, stay tuned!</p>
          </div>
        </div>
      </main>

      <section id="Projects" className="space-y-6">
        <div className="flex items-center gap-3">
          <span className="h-2 w-2 rounded-full bg-slate-900" />
          <h2 className="text-2xl font-semibold text-slate-900">Projects</h2>
        </div>

        <a href="/driven-distributions.html" className="relative overflow-hidden rounded-[2rem] border border-slate-200 bg-cover bg-center shadow-[0_30px_120px_-60px_rgba(15,23,42,0.35)] block" style={{ backgroundImage: 'url(/nautre.jpg)' }}>
          <div className="absolute inset-0 bg-[linear-gradient(180deg,_rgba(15,23,42,0.75),_rgba(15,23,42,0.45))]" />
          <div className="relative p-8 sm:p-10">
            <span className="text-xs font-semibold uppercase tracking-[0.3em] text-slate-200">Featured project</span>
            <h3 className="mt-3 text-3xl font-semibold leading-tight text-white sm:text-4xl">The Sawley arms</h3>
            <p className="mt-4 max-w-3xl text-sm leading-7 text-slate-300 sm:text-base">High Quality pub experience coming to roblox soon!</p>
          </div>
        </a>
      </section>
    </div>
  </div>
);
