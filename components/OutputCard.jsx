import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export default function OutputCard({ title, content, action }) {
  return (
    <Card
      size="sm"
      className="flex w-full flex-col border border-purple-500/40 bg-white/5 text-zinc-100 ring-0 shadow-sm shadow-purple-500/20"
    >
      <CardHeader className="shrink-0">
        <CardTitle className="capitalize text-zinc-100">{title}</CardTitle>
      </CardHeader>
      <CardContent className="min-h-0 flex-1 overflow-hidden pb-2">
        <p className="max-h-32 overflow-y-auto overflow-x-hidden break-words text-sm leading-relaxed text-zinc-400 sm:max-h-40 sm:text-base">
          {content}
        </p>
      </CardContent>
      <CardFooter className="mt-auto shrink-0 justify-end border-t border-white/10 bg-grey">
        <Button
          size="sm"
          className="rounded-lg bg-purple-600 px-6 text-md text-white hover:bg-purple-800"
        >
          {action}
        </Button>
      </CardFooter>
    </Card>
  );
}
