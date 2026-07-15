export default function Loading() {
  return (
    <main className="grid min-h-screen place-items-center bg-[#070708] text-white">
      <div className="text-center">
        <div className="mx-auto mb-5 h-10 w-10 animate-spin rounded-full border border-white/20 border-t-[#58a6ff]" />
        <p className="text-sm uppercase tracking-[0.18em] text-white/60">Loading portfolio</p>
      </div>
    </main>
  );
}
