import { Skeleton } from "@/components/ui/skeleton";

export default function Loading() {
  return (
    <div className="flex flex-col space-y-3">
      <Skeleton className="min-h-157.5 h-full w-full bg-zinc-500 mt-5"/>
    </div>
  );
}


