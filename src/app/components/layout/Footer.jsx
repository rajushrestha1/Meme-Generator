export default function Footer() {
  return (
    <footer className="border-t border-white/10 px-6 py-8">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 md:flex-row">
        <p className="text-sm text-white/30">
          MemeForge © 2026
        </p>

        <div className="flex gap-6 text-sm text-white/40">
          <a className="hover:text-white">API Docs</a>

          <a className="hover:text-white">Privacy</a>

          <a className="hover:text-white">Terms</a>
        </div>
      </div>
    </footer>
  );
}