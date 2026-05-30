export default function ExampleChip({ text, onClick }) {
  return (
    <button onClick={onClick} className="bg-white/5 text-zinc-500 text-sm sm:text-md rounded-full border border-white/15 px-3 sm:px-4 py-2 hover:border-purple-500/60 hover:text-zinc-300 transition-all duration-200 whitespace-normal sm:whitespace-nowrap text-center max-w-full">
      {text}
    </button>
  );
}
