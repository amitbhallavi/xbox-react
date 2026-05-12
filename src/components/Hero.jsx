import { useDispatch, useSelector } from "react-redux";
import { setGame, nextGame, prevGame } from "../store/store";
import { games } from "../data/xboxData";

export default function Hero() {
  const dispatch = useDispatch();
  const currentGame = useSelector((s) => s.hero.currentGame);
  const game = games[currentGame];

  return (
    <section
      className="relative w-full min-h-screen flex flex-col justify-center items-center text-center text-white transition-all duration-700"
      style={{
        backgroundImage: `url('${game.bg}')`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/50" />

      {/* Symbol — positioned absolute like original */}
      <div
        className="absolute text-[#e81123] font-black select-none pointer-events-none"
        style={{ fontSize: "72px", top: "28%", left: "50%", transform: "translateX(-50%)" }}
      >
        {game.symbol}
      </div>

      {/* Main content */}
      <div className="relative z-10 flex flex-col items-center gap-4 px-6">
        {/* NOW AVAILABLE badge */}
        <div className="bg-[#F00508] text-black font-black text-sm px-4 py-1 tracking-wider">
          {game.tag}
        </div>

        {/* Game title */}
        <h1 className="text-4xl md:text-6xl font-bold tracking-tight">{game.title}</h1>

        {/* Subtitle */}
        <p className="text-lg md:text-xl text-gray-200">{game.subtitle}</p>

        {/* Buttons */}
        <div className="flex flex-wrap gap-4 justify-center mt-2">
          <button className="bg-[#F00508] text-black font-black text-sm px-7 py-3 rounded-sm hover:underline transition-all tracking-wider uppercase">
            {game.joinLabel} &gt;
          </button>
          <button className="bg-transparent border-none text-[#e81123] font-black text-sm px-7 py-3 hover:underline transition-all tracking-wider uppercase">
            {game.getLabel} &gt;
          </button>
        </div>
      </div>

      {/* Slide indicator dots */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex gap-3 z-10">
        {games.map((_, i) => (
          <button
            key={i}
            onClick={() => dispatch(setGame(i))}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${
              i === currentGame ? "bg-white scale-125" : "bg-white/40 hover:bg-white/70"
            }`}
          />
        ))}
      </div>

      {/* Prev / Next arrows */}
      <button
        onClick={() => dispatch(prevGame())}
        className="absolute left-4 top-1/2 -translate-y-1/2 z-10 text-white/60 hover:text-white text-3xl font-bold transition-all"
      >
        ‹
      </button>
      <button
        onClick={() => dispatch(nextGame())}
        className="absolute right-4 top-1/2 -translate-y-1/2 z-10 text-white/60 hover:text-white text-3xl font-bold transition-all"
      >
        ›
      </button>
    </section>
  );
}
