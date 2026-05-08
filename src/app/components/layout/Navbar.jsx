export default function Navbar() {
  return (
    <nav className="border-b border-white/10 px-6 py-4">
      <div className="mx-auto flex max-w-7xl items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-violet-600">
            🔥
          </div>

          <h1 className="text-xl font-semibold tracking-tight">
            MemeGenerator
          </h1>
        </div>

        <div className="hidden items-center gap-8 md:flex">
          <a className="text-sm text-white/60 hover:text-white">
            Features
          </a>

          <a className="text-sm text-white/60 hover:text-white">
            Pricing
          </a>

          <a className="text-sm text-white/60 hover:text-white">
            Dashboard
          </a>

          <a className="text-sm text-white/60 hover:text-white">
            API
          </a>
        </div>

        <button className="rounded-xl bg-violet-600 px-5 py-2 text-sm font-medium hover:bg-violet-700">
          Get Started
        </button>
      </div>
    </nav>
  );
}