"use client";

import { useState } from "react";
import { GitHubUser, UserCard } from "@/entities/user";
import { searchUser, SearchForm } from "@/features/search-user";
import { Spinner } from "@/shared";

export function UserSearchWidget() {
  const [user, setUser] = useState<GitHubUser | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [searched, setSearched] = useState(false);

  const handleSearch = async (username: string) => {
    setLoading(true);
    setError(null);
    setSearched(true);

    const result = await searchUser(username);

    if (result) {
      setUser(result);
    } else {
      setUser(null);
      setError("사용자를 찾을 수 없습니다");
    }

    setLoading(false);
  };

  return (
    <div className="flex w-full flex-col items-center gap-6">
      <SearchForm onSearch={handleSearch} loading={loading} />

      {loading && (
        <div className="flex items-center justify-center py-12">
          <Spinner />
        </div>
      )}

      {!loading && !searched && (
        <p className="py-12 text-gray-500">GitHub 사용자명을 검색하세요</p>
      )}

      {!loading && searched && error && (
        <p className="py-12 text-red-500">{error}</p>
      )}

      {!loading && user && <UserCard user={user} />}
    </div>
  );
}
