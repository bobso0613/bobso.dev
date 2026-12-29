const details = [
  ['01', 'Selected work'],
  ['02', 'Experiments'],
  ['03', 'About Bob'],
];

function Header() {
  return (
    <header className="relative z-10 mx-auto flex w-full max-w-360 items-center justify-between border-b border-white/13 py-6 sm:py-8">
      <a
        className="text-[1.08rem] font-semibold tracking-[-0.04em] no-underline"
        href="/"
        aria-label="bobso.dev home"
      >
        bobso<span className="text-[#b3e861]">.dev</span>
      </a>
      <div className="flex items-center gap-2.5 text-[0.72rem] tracking-[0.08em] text-[#f4f1e8]/60 uppercase">
        <span
          className="size-2 rounded-full bg-[#b3e861] shadow-[0_0_0_0.25rem_rgb(179_232_97/10%)] motion-safe:animate-pulse"
          aria-hidden="true"
        />
        <span className="hidden sm:inline">Building in progress</span>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="max-w-304" aria-labelledby="coming-soon-title">
      <div className="mb-8 flex items-center gap-4 text-[0.68rem] font-medium tracking-[0.16em] text-[#f4f1e8]/46 uppercase">
        <span>Personal portfolio</span>
        <span className="h-px w-10 bg-white/26" aria-hidden="true" />
        <span>2026</span>
      </div>
      <h1
        className="max-w-248 text-[clamp(3.1rem,15vw,8rem)] leading-[0.98] font-normal tracking-[-0.07em] sm:text-[clamp(3.25rem,7.8vw,8rem)]"
        id="coming-soon-title"
      >
        Something <em className="text-[#b3e861] not-italic">thoughtful</em>
        <br /> is taking shape.
      </h1>
      <p className="mt-9 max-w-136 text-[clamp(1rem,1.35vw,1.15rem)] leading-7 text-[#f4f1e8]/58">
        A new home for the things I build, explore, and learn. For now, this space is being
        carefully put together.
      </p>
      <div className="mt-14 flex max-w-116 items-center gap-5">
        <span className="text-[0.72rem] font-semibold tracking-[0.14em] uppercase">
          Coming soon
        </span>
        <span className="h-px flex-1 bg-white/18" aria-hidden="true" />
        <span
          className="grid size-10 place-items-center rounded-full border border-white/20 text-[1.1rem] text-[#b3e861]"
          aria-hidden="true"
        >
          ↗
        </span>
      </div>
    </section>
  );
}

function Preview() {
  return (
    <section
      className="mt-20 border-t border-white/13 sm:mt-28 lg:mt-36"
      aria-label="Portfolio preview"
    >
      <div className="flex items-center justify-between py-4 text-[0.68rem] tracking-[0.08em] text-[#f4f1e8]/36 uppercase">
        <p className="m-0">Inside the portfolio</p>
        <span className="hidden sm:inline">Currently under construction</span>
      </div>
      <div className="grid grid-cols-1 border-t border-white/13 md:grid-cols-3">
        {details.map(([number, label]) => (
          <div
            className="flex items-center gap-4 border-b border-white/13 py-5 last:border-b-0 md:border-r md:border-b-0 md:px-6 md:first:pl-0 md:last:border-r-0 md:last:pr-0"
            key={number}
          >
            <span className="text-[0.68rem] text-[#b3e861]">{number}</span>
            <p className="m-0 flex-1 text-sm text-[#f4f1e8]/72">{label}</p>
            <span className="text-[#f4f1e8]/28" aria-hidden="true">
              →
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}

export default function App() {
  return (
    <div className="relative flex min-h-screen flex-col overflow-hidden bg-[#10110f] px-5 font-sans text-[#f4f1e8] antialiased sm:px-8 lg:px-20">
      <div
        className="pointer-events-none absolute inset-0 z-0 bg-[linear-gradient(rgb(255_255_255/2%)_1px,transparent_1px),linear-gradient(90deg,rgb(255_255_255/2%)_1px,transparent_1px)] bg-size-[56px_56px] mask-[linear-gradient(to_bottom,black,transparent_72%)]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -top-80 -right-40 z-0 size-184 rounded-full bg-[radial-gradient(circle,rgb(179_232_97/13%),transparent_68%)]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-80 -left-56 z-0 size-168 rounded-full bg-[radial-gradient(circle,rgb(103_148_126/10%),transparent_68%)]"
        aria-hidden="true"
      />
      <Header />
      <main className="relative z-10 mx-auto flex w-full max-w-360 flex-1 flex-col justify-center pt-18 pb-12 sm:pt-24 lg:pt-32">
        <Hero />
        <Preview />
      </main>
      <footer className="relative z-10 mx-auto flex w-full max-w-360 flex-col items-start justify-between gap-4 border-t border-white/13 pt-6 pb-8 text-[0.68rem] tracking-[0.04em] text-[#f4f1e8]/32 uppercase sm:flex-row sm:items-center">
        <p className="m-0">© 2026 bobso.dev</p>
        <p className="m-0">Made with curiosity and intention.</p>
      </footer>
    </div>
  );
}
