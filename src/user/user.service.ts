type User = {
  name: string;
  email: string;
};
const users: User[] = [
  { name: "User 1", email: "user1@example.com" },
  { name: "User 2", email: "user2@example.com" },
];

export function getUsers(): User[] {
  return users;
}
export function getUserByEmail(email: string): User | null {
  const user = users.find((u: User) => {
    if (u.email === email) return u;
  }) ?? null;

  return user;
}
