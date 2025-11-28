import { UserSearchWidget } from "@/widgets/user-search";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col items-center bg-gray-50 px-4 py-12">
      <main className="w-full max-w-2xl">
        <h1 className="mb-8 text-center text-3xl font-bold text-gray-900">
          GitHub User Search
        </h1>
        <UserSearchWidget />
      </main>
    </div>
  );
}
