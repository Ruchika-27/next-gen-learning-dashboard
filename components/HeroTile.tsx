export default function HeroTile() {
  return (
    <section className="bg-zinc-900 rounded-3xl p-8 text-white">
      <h1 className="text-4xl font-bold">
        Welcome back, Ruchika 👋
      </h1>

      <p className="mt-4 text-zinc-400">
        Keep learning and maintain your streak!
      </p>

      <div className="mt-6 inline-flex items-center gap-2 rounded-full bg-orange-500/20 px-4 py-2">
        🔥 <span>7 Day Streak</span>
      </div>
    </section>
  );
}