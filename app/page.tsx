export default function Home() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-slate-950 text-slate-100">
      <div className="w-full max-w-6xl px-6 py-10 sm:px-8 lg:py-14">
        <div className="rounded-[2rem] border border-white/10 bg-slate-950/95 p-6 shadow-[0_40px_120px_-50px_rgba(15,23,42,0.7)] sm:p-10">
          <header className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div className="space-y-2">
              <p className="text-sm uppercase tracking-[0.3em] text-slate-400">@b_aileyy</p>
              <h1 className="text-4xl font-semibold tracking-tight text-white sm:text-5xl">I am Bailey, a passionate and reliable Programmer and Web Developer.</h1>
            </div>
          <div className="flex flex-wrap items-center gap-3">
            <a href="#focus" className="rounded-full border border-slate-700 bg-white/5 px-4 py-2 text-sm font-semibold transition hover:border-slate-500 hover:bg-white/10">My Focus</a>
            <a href="#about" className="rounded-full border border-slate-700 bg-white/5 px-4 py-2 text-sm font-semibold transition hover:border-slate-500 hover:bg-white/10">Why Me?</a>
            <a href="#payment" className="rounded-full border border-slate-700 bg-white/5 px-4 py-2 text-sm font-semibold transition hover:border-slate-500 hover:bg-white/10">Payment</a>
          </div>
        </header>

        <section className="mt-10 grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="rounded-[2rem] border border-white/10 bg-white/5 p-8 shadow-[0_20px_120px_-40px_rgba(15,23,42,0.8)] backdrop-blur-xl">
            <div className="space-y-6">
              <div className="flex flex-wrap items-center gap-4 text-slate-400">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10 text-xl font-bold text-white">👋</span>
                <div>
                  <p className="text-sm uppercase tracking-[0.3em] text-slate-400">hey, i'm bailey!</p>
                  <p className="text-base text-slate-300">A multi-careered individual offering proven leadership in great comprehensive situations. Highly motivated with a strong work ethic, adaptability, and exceptional interpersonal skills.</p>
                </div>
              </div>

              <div className="space-y-4 text-slate-300">
                <p>I have been developing on Roblox for 4+ years and developed off-platform for 2+ years. Overall, contributing to over 42 million visits on Roblox.</p>
                <p>Outside of Roblox I focus on Node.js: creating web applications or systems that connect to Roblox, such as advanced Discord bots. I also have experience maintaining and updating Linux servers (e.g., Ubuntu) and deploying and hosting applications.</p>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="rounded-[2rem] border border-white/10 bg-slate-900/90 p-8 shadow-[0_20px_80px_-40px_rgba(15,23,42,0.8)]">
              <h2 className="text-xl font-semibold text-white">Quick links</h2>
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <a href="#focus" className="rounded-3xl border border-white/10 bg-white/5 p-5 transition hover:border-slate-500 hover:bg-white/10">
                  <p className="text-sm uppercase tracking-[0.3em] text-slate-400">Focus</p>
                  <p className="mt-3 text-base text-slate-100">Backend systems, Node.js, and robust Roblox integrations.</p>
                </a>
                <a href="#contact" className="rounded-3xl border border-white/10 bg-white/5 p-5 transition hover:border-slate-500 hover:bg-white/10">
                  <p className="text-sm uppercase tracking-[0.3em] text-slate-400">Contact</p>
                  <p className="mt-3 text-base text-slate-100">Available for freelance work, contracts, and collaborative projects.</p>
                </a>
              </div>
            </div>

            <div className="rounded-[2rem] border border-white/10 bg-white/5 p-8">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-sm uppercase tracking-[0.3em] text-slate-400">profiles</p>
                  <p className="mt-2 text-lg font-semibold text-white">Social and portfolio</p>
                </div>
                <div className="inline-flex items-center gap-2 rounded-full bg-slate-800/80 px-3 py-2 text-sm text-slate-200">Links</div>
              </div>
              <div className="mt-6 space-y-3 text-slate-300">
                <p>GitHub · Twitter · Discord · Roblox</p>
                <p className="text-sm text-slate-500">Share portfolio links, project highlights, and contact info directly when you're ready.</p>
              </div>
            </div>
          </div>
        </section>

        <section id="focus" className="mt-16 rounded-[2rem] border border-white/10 bg-white/5 p-8 shadow-[0_30px_100px_-50px_rgba(15,23,42,0.9)]">
          <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-slate-400">My Focus</p>
              <h2 className="mt-4 text-3xl font-semibold text-white">Full-stack development with backend-first systems</h2>
            </div>
            <div className="space-y-4 text-slate-300">
              <p>I am a full-stack developer with main focus on backend systems. On Roblox I create modular, organised and advanced code for the frontend and backend, design UI, and maintain and manage existing code and ensure it is up to date with the best practices.</p>
              <p>Outside of Roblox I focus on Node.js: creating web applications or systems that connect to Roblox, such as advanced Discord bots. I also have experience maintaining and updating Linux servers (e.g., Ubuntu) and deploying and hosting applications.</p>
            </div>
          </div>
        </section>

        <section id="about" className="mt-12 grid gap-8 lg:grid-cols-[0.95fr_1.05fr]">
          <div className="rounded-[2rem] border border-white/10 bg-slate-900/90 p-8">
            <p className="text-sm uppercase tracking-[0.3em] text-slate-400">Why Me?</p>
            <h2 className="mt-4 text-3xl font-semibold text-white">Built for practical, polished code</h2>
            <div className="mt-6 space-y-4 text-slate-300">
              <p>I am passionate about coding and have an extensive list of skills and experience. I am committed to all projects and can adapt to any coding style, such as OOP.</p>
              <p>I frequently research the best coding practices as well as any new innovative technology that has recently been introduced, which may be able to improve workflows or code.</p>
            </div>
          </div>
          <div className="rounded-[2rem] border border-white/10 bg-white/5 p-8">
            <div className="space-y-4 text-slate-300">
              <p className="text-sm uppercase tracking-[0.3em] text-slate-400">Experience</p>
              <ul className="space-y-3 text-base leading-7">
                <li>4+ years developing on Roblox and 2+ years off-platform.</li>
                <li>Advanced Roblox frontend/backend systems and UI design.</li>
                <li>Node.js applications that connect to Roblox and Discord bots.</li>
                <li>Linux server administration, deployment, and hosting.</li>
              </ul>
            </div>
          </div>
        </section>

        <section id="payment" className="mt-12 rounded-[2rem] border border-white/10 bg-slate-900/90 p-8">
          <p className="text-sm uppercase tracking-[0.3em] text-slate-400">Payment</p>
          <h2 className="mt-4 text-3xl font-semibold text-white">Flexible, fair, and project-focused compensation</h2>
          <div className="mt-6 space-y-4 text-slate-300">
            <p>Compensation is something I like to sort out collaboratively, making sure it's fair for everyone involved. I'm flexible with rates and always open to discussing what makes sense depending on the project's goals, size, and complexity.</p>
            <p>Generally, I'm paid for the specific work or services I deliver, not on a fixed wage—unless the role involves ongoing responsibilities or leadership that requires consistent attention.</p>
            <p>I prefer PayPal payments via my PayPal link, however Robux is also accepted. It must be understood that, unless specifically agreed, Robux tax must be covered by the client who is working with me.</p>
          </div>
        </section>

        <section id="contact" className="mt-16 rounded-[2rem] border border-white/10 bg-white/5 p-8 text-slate-300 shadow-[0_20px_80px_-40px_rgba(15,23,42,0.8)]">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-slate-400">Let's talk</p>
              <p className="mt-3 text-2xl font-semibold text-slate-950">Ready to work together?</p>
            </div>
            <div className="flex flex-wrap gap-3 text-sm">
              <a href="mailto:hello@example.com" className="rounded-full bg-slate-950 px-5 py-3 font-semibold text-white transition hover:bg-slate-800">Email</a>
              <a href="#" className="rounded-full border border-slate-700 px-5 py-3 text-slate-950 transition hover:bg-slate-100">Discord</a>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
