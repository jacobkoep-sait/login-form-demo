// src/auth/fakeAuth.ts

type LoginInput = {
  email: string;
  password: string;
};

const USERS: Record<string, string> = {
  "test@sait.ca": "Password123!",
  "student@sait.ca": "Student123!",
  "admin@sait.ca": "Admin123!",
};

function sleep(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export async function fakeLogin({
  email,
  password,
}: LoginInput): Promise<void> {
  await sleep(2000); // simulate network delay

  const expectedPassword = USERS[email.toLowerCase()];
  if (!expectedPassword || expectedPassword !== password) {
    throw new Error("Invalid credentials");
  }

  // success: return void
}
