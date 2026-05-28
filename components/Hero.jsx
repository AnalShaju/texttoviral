import { Textarea } from "./ui/textarea";
import { Button } from "./ui/button";
import ExampleChip from "./ExampleChip";
export default function Hero() {
  const examples = [
    "I launched my SaaS today",
    "just quit my job for my startup",
    "working on a new feature",
  ];
  return (
    <div className="text-center mx-auto w-full max-w-3xl px-4 sm:px-6 pt-14 sm:pt-16 md:pt-24">
      <h1 className="text-2xl sm:text-3xl md:text-5xl font-black leading-tight mb-4 tracking-tight">
        for people who <br />
        <span className="text-purple-500">suck at posting</span>
      </h1>
      <p className="text-zinc-400 text-sm sm:text-base md:text-lg max-w-xl mx-auto leading-relaxed">
        paste a rough thought. get viral, funny, founder, and thread versions instantly.
      </p>
      <div className="w-full max-w-2xl mx-auto border border-purple-500/60 rounded-3xl shadow-sm shadow-purple-500 mt-8 sm:mt-10 bg-gray-600/20">
        <Textarea
          className="
          ext-base sm:text-lg px-4 pt-4 caret-zinc-400 border-none outline-none focus-visible:ring-0 focus-visible:ring-offset-0 resize-none min-h-24 sm:min-h-20 rounded-3xl bg-transparent placeholder:text-zinc-500 placeholder:text-base sm:placeholder:text-lg"
          placeholder="paste your boring post or thought..."
        />
        <div className="flex justify-end px-3 pb-3">
          <Button className="bg-purple-500 hover:bg-purple-700 text-white rounded-lg">
            Generate
          </Button>
        </div>
      </div>
      <div className="flex-col flex items-center mt-8 sm:mt-10">
        <p className="text-md text-zinc-600">Try Examples</p>
        <div className="flex flex-wrap justify-center gap-3 sm:gap-5 pt-4 sm:pt-5 w-full">
          {examples.map((example) => (
            <ExampleChip key={example} text={example} />
          ))}
        </div>
      </div>
    </div>
  );
}
