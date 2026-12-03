import { auth, currentUser } from "@clerk/nextjs/server";

export async function getUserId(): Promise<string | null> {
  const { userId } = await auth();
  return userId;
}

export async function getUser() {
  const user = await currentUser();
  if (!user) return null;

  return {
    id: user.id,
    email: user.primaryEmailAddress?.emailAddress ?? null,
    firstName: user.firstName,
    lastName: user.lastName,
    imageUrl: user.imageUrl,
    publicMetadata: user.publicMetadata,
    unsafeMetadata: user.unsafeMetadata,
  };
}

export async function isAdmin(userId: string): Promise<boolean> {
  const adminIds = (process.env.ADMIN_USER_IDS ?? "")
    .split(",")
    .map((id) => id.trim())
    .filter(Boolean);
  return adminIds.includes(userId);
}

/**
 * Server-action guard: throws unless the caller is a signed-in admin.
 * Use this in every admin mutation (the service-role DB client bypasses RLS,
 * so these actions must authorize explicitly).
 */
export async function requireAdmin(): Promise<string> {
  const { userId } = await auth();
  if (!userId) throw new Error("Unauthorized");
  if (!(await isAdmin(userId))) throw new Error("Forbidden");
  return userId;
}
