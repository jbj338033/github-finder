import { Skeleton } from "@/shared";

export function UserCardSkeleton() {
  return (
    <div className="w-full rounded-xl bg-white p-6 shadow-lg">
      <div className="flex flex-col items-center gap-4 sm:flex-row sm:items-start">
        <Skeleton className="h-[120px] w-[120px] rounded-full" />
        <div className="flex flex-1 flex-col items-center sm:items-start">
          <Skeleton className="h-7 w-40" />
          <Skeleton className="mt-1 h-5 w-24" />
          <Skeleton className="mt-2 h-5 w-full max-w-xs" />
          <div className="mt-4 flex gap-6">
            <div className="flex flex-col items-center gap-1">
              <Skeleton className="h-5 w-8" />
              <Skeleton className="h-4 w-12" />
            </div>
            <div className="flex flex-col items-center gap-1">
              <Skeleton className="h-5 w-8" />
              <Skeleton className="h-4 w-12" />
            </div>
            <div className="flex flex-col items-center gap-1">
              <Skeleton className="h-5 w-8" />
              <Skeleton className="h-4 w-12" />
            </div>
          </div>
          <Skeleton className="mt-4 h-9 w-36 rounded-lg" />
        </div>
      </div>
    </div>
  );
}
