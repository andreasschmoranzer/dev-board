import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

export function SkeletonCard() {
  return (
    <>
      <CardHeader className="flex gap-4">
        <Skeleton className="h-7 w-8 shrink-0 rounded-md bg-background" />
        <Skeleton className="h-7 w-34 rounded-md bg-background" />
      </CardHeader>
      <CardContent className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <Skeleton className="w-full h-52 bg-background rounded-md sm:w-72" />
        <Skeleton className="w-full h-52 bg-background rounded-md sm:w-72" />
        <Skeleton className="w-full h-52 bg-background rounded-md sm:w-72" />
      </CardContent>
    </>
  );
}
