export default function Loading() {
  return (
    <div className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-white/70 backdrop-blur-md">
      <div className="relative flex items-center justify-center w-24 h-24 mb-6">
        <div className="absolute w-full h-full border-4 border-gray-100 rounded-full"></div>

        <div className="absolute w-full h-full border-4 border-black rounded-full border-t-transparent border-l-transparent animate-spin"></div>

        <div className="absolute w-3/4 h-3/4 border-4 border-gray-300 rounded-full border-b-transparent border-r-transparent animate-[spin_1.5s_linear_infinite_reverse]"></div>

        <div className="absolute text-xl font-black tracking-tighter text-black">
          S.
        </div>
      </div>

      <h2 className="text-sm font-bold tracking-[0.3em] uppercase text-gray-400 animate-pulse">
        Loading Style
      </h2>
    </div>
  );
}
