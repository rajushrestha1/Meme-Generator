export default function EditorPreview() {
  return (
    <section className="mx-auto max-w-7xl px-6 pb-24">
      <div className="overflow-hidden rounded-3xl border border-white/10 bg-[#111118]">
        <div className="flex items-center gap-2 border-b border-white/10 px-6 py-4">
          <div className="h-3 w-3 rounded-full bg-red-400" />
          <div className="h-3 w-3 rounded-full bg-yellow-400" />
          <div className="h-3 w-3 rounded-full bg-green-400" />
        </div>

        <div className="grid min-h-112.5 md:grid-cols-[220px_1fr_220px]">
          <div className="border-r border-white/10 p-5">
            <p className="mb-4 text-xs uppercase tracking-widest text-white/30">
              Tools
            </p>

            <div className="space-y-3">
              <button className="w-full rounded-lg bg-violet-500/20 px-4 py-2 text-left text-sm text-violet-300">
                Text Tool
              </button>

              <button className="w-full rounded-lg bg-white/5 px-4 py-2 text-left text-sm text-white/60">
                Image Tool
              </button>
            </div>
          </div>

          <div className="flex items-center justify-center p-10">
            <div className="relative flex h-65 w-105 items-center justify-center rounded-2xl bg-linear-to-br from-violet-900 to-indigo-950">
              <div className="absolute top-4 text-center text-xl font-black">
                WHEN YOU PUSH TO MAIN
              </div>

              <div className="text-7xl opacity-40">
                🤦
              </div>

              <div className="absolute bottom-4 text-center text-xl font-black">
                ON FRIDAY NIGHT
              </div>
            </div>
          </div>

          <div className="border-l border-white/10 p-5">
            <button className="w-full rounded-lg bg-violet-600 px-4 py-3">
              Download PNG
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}