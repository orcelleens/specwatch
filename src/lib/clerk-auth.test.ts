import { afterEach, describe, expect, it, vi } from "vitest";
import { isAdmin } from "./clerk-auth";

describe("isAdmin", () => {
  afterEach(() => {
    vi.unstubAllEnvs();
  });

  it("matches exact admin ids and trims whitespace", async () => {
    vi.stubEnv("ADMIN_USER_IDS", "user_abc, user_def");
    await expect(isAdmin("user_abc")).resolves.toBe(true);
    await expect(isAdmin("user_def")).resolves.toBe(true);
  });

  it("rejects non-admins and substring matches", async () => {
    vi.stubEnv("ADMIN_USER_IDS", "user_abcdef");
    await expect(isAdmin("user_abc")).resolves.toBe(false);
    await expect(isAdmin("user_xyz")).resolves.toBe(false);
  });

  it("denies everyone when ADMIN_USER_IDS is empty", async () => {
    vi.stubEnv("ADMIN_USER_IDS", "");
    await expect(isAdmin("user_abc")).resolves.toBe(false);
  });
});