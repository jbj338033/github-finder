"use client";

import { useState } from "react";
import { Input, Button } from "@/shared";

interface SearchFormProps {
  onSearch: (username: string) => void;
  loading: boolean;
}

export function SearchForm({ onSearch, loading }: SearchFormProps) {
  const [username, setUsername] = useState("");

  const handleSubmit = () => {
    if (username.trim()) {
      onSearch(username.trim());
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      handleSubmit();
    }
  };

  return (
    <div className="flex w-full gap-2" onKeyDown={handleKeyDown}>
      <Input
        placeholder="GitHub 사용자명을 입력하세요"
        value={username}
        onChange={setUsername}
        disabled={loading}
      />
      <Button onClick={handleSubmit} disabled={!username.trim()} loading={loading}>
        검색
      </Button>
    </div>
  );
}
