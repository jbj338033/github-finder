import { GitHubUser } from "@/entities/user";

export async function searchUser(username: string): Promise<GitHubUser | null> {
  const response = await fetch(`https://api.github.com/users/${username}`);

  if (!response.ok) {
    return null;
  }

  return response.json();
}
