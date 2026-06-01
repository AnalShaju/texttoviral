"use client"
import { Textarea } from "./ui/textarea";
import { Button } from "./ui/button";
import ExampleChip from "./ExampleChip";
import OutputCard from "./OutputCard";
import { useState } from "react";
import { Skeleton } from "./ui/skeleton";
import posthog from "posthog-js";
export default function Hero() {
  const [input, setInput] = useState("")
  const [output, setOutput] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const generateButton = async () => {
    posthog.capture("tweet_generate_clicked", { input_length: input.length })
    if (!input.trim()){
      setError("Please enter some text")
      return
    }
    setError(null)
    setLoading(true)
    setOutput(null)
    try {
      const response = await fetch("/api/generate", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "X-POSTHOG-DISTINCT-ID": posthog.get_distinct_id(),
          "X-POSTHOG-SESSION-ID": posthog.get_session_id() ?? "",
        },
        body: JSON.stringify({input})
      })
      if(!response.ok)
        throw new Error('Something went wrong')
      const data = await response.json()
      setOutput(data)
      posthog.capture("tweet_generated", { input_length: input.length })
    } catch (error) {
      setError('Something wen wrong. Please try again.')
      posthog.capture("tweet_generation_failed", { error: error?.message })
      posthog.captureException(error)
    } finally {
      setLoading(false)
    }
  }
  const SkeletonCard = () => (
    <div className="border border-white/10 rounded-2xl p-4 space-y-3">
      <Skeleton className="h-4 w-24 bg-zinc-800" />  {/* title line */}
      <Skeleton className="h-3 w-full bg-zinc-800" /> {/* text line 1 */}
      <Skeleton className="h-3 w-full bg-zinc-800" /> {/* text line 2 */}
      <Skeleton className="h-3 w-3/4 bg-zinc-800" />  {/* text line 3 shorter */}
    </div>
  )

  const examples = [
    "I launched my SaaS today",
    "just quit my job for my startup",
    "working on a new feature",
  ];
  return (
    <>
    <div className="text-center mx-auto w-full max-w-3xl px-4 sm:px-6 pt-14 sm:pt-16 md:pt-24">
      <h1 className="text-2xl sm:text-3xl md:text-5xl font-black leading-tight mb-4 tracking-tight">
        for people who <br />
        <span className="text-purple-500">suck at posting</span>
      </h1>
      <p className="text-zinc-400 text-sm sm:text-base md:text-lg max-w-xl mx-auto leading-relaxed">
        paste a rough thought. get viral, funny, founder, and thread versions instantly.
      </p>

      <div className="mt-6 sm:mt-8 flex justify-center">
        <a
          href="https://tinylaunch.com"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block transition-opacity hover:opacity-90"
        >
          <img
            src="https://tinylaunch.com/tinylaunch_badge_launching_soon.svg"
            alt="TinyLaunch Badge"
            className="h-auto w-[160px] sm:w-[202px] max-w-full"
          />
        </a>
      </div>

      <div className="w-full max-w-2xl mx-auto border border-purple-500/60 rounded-3xl shadow-sm shadow-purple-500 mt-6 sm:mt-8 bg-gray-600/20">
        <Textarea
        value={input}
        onChange={(event) => setInput(event.target.value)}
          className="text-base sm:text-lg px-4 pt-4 caret-zinc-400 border-none outline-none focus-visible:ring-0 focus-visible:ring-offset-0 resize-none min-h-24 sm:min-h-20 rounded-3xl bg-transparent placeholder:text-zinc-500 placeholder:text-base sm:placeholder:text-lg"
          placeholder="paste your boring post or thought..."
        />
        {error && <p className="text-red-400 text-sm mt-2">{error}</p>}
        <div className="flex justify-end px-3 pb-3">
          <Button onClick={generateButton} className="bg-purple-500 hover:bg-purple-700 text-white rounded-lg">
            Generate
          </Button>
        </div>
      </div>
      <div className="flex-col flex items-center mt-8 sm:mt-10">
        <p className="text-md text-zinc-600">Try Examples</p>
        <div className="flex flex-wrap justify-center gap-3 sm:gap-5 pt-4 sm:pt-5 w-full">
          {examples.map((example) => (
            <ExampleChip key={example} text={example} onClick={() => { setInput(example); posthog.capture("example_chip_clicked", { example }) }} />
          ))}
        </div>
      </div>
    </div>
{
  loading && (
        <section className="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 sm:pt-10 pb-10 sm:pb-14">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
       <SkeletonCard />
       <SkeletonCard />
       <SkeletonCard />
       <SkeletonCard />
      </div>
    </section>
  )
}
{
  output && !loading && (
        <section className="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 sm:pt-10 pb-10 sm:pb-14">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
        <OutputCard
          title="Viral"
          content={output.viral}
        />
        <OutputCard
          title="Funny"
          content={output.funny}
        />
        <OutputCard
          title="Founder"
          content={output.founder}
        />
        <OutputCard
          title="Thread"
          content={output.thread}
        />
      </div>
    </section>
  )
}

    </>
  );
}
