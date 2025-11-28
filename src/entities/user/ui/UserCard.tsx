import Image from "next/image";
import { GitHubUser } from "../model/types";

interface UserCardProps {
  user: GitHubUser;
}

export function UserCard({ user }: UserCardProps) {
  return (
    <div className="w-full rounded-xl bg-white p-6 shadow-lg">
      <div className="flex flex-col items-center gap-4 sm:flex-row sm:items-start">
        <Image
          src={user.avatar_url}
          alt={user.login}
          width={120}
          height={120}
          className="rounded-full"
        />
        <div className="flex flex-1 flex-col items-center text-center sm:items-start sm:text-left">
          <h2 className="text-xl font-bold text-gray-900">
            {user.name || user.login}
          </h2>
          <p className="text-gray-500">@{user.login}</p>
          {user.bio && (
            <p className="mt-2 text-gray-700">{user.bio}</p>
          )}
          <div className="mt-4 flex gap-6 text-sm text-gray-600">
            <div className="flex flex-col items-center">
              <span className="font-bold text-gray-900">{user.followers}</span>
              <span>팔로워</span>
            </div>
            <div className="flex flex-col items-center">
              <span className="font-bold text-gray-900">{user.following}</span>
              <span>팔로잉</span>
            </div>
            <div className="flex flex-col items-center">
              <span className="font-bold text-gray-900">{user.public_repos}</span>
              <span>저장소</span>
            </div>
          </div>
          <a
            href={user.html_url}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex items-center gap-2 rounded-lg bg-[#24292e] px-4 py-2 text-sm text-white transition-colors hover:bg-[#3a3f44]"
          >
            GitHub 프로필 보기
          </a>
        </div>
      </div>
    </div>
  );
}
