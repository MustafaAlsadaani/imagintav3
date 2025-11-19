export default function Loading() {
  return (
    <div className="min-h-screen bg-charcoal-950 flex items-center justify-center">
      <div className="flex flex-col items-center gap-4">
        <div className="w-12 h-12 border-4 border-clay-500/30 border-t-clay-500 rounded-full animate-spin" />
        <p className="font-jakarta text-stone-400 text-sm">Loading...</p>
      </div>
    </div>
  );
}
