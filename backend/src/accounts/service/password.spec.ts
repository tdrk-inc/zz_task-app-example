import { hashPassword, verifyPassword } from "./password";

describe("password", () => {
  it("保存する値は元のパスワードと違う", () => {
    expect(hashPassword("password123")).not.toContain("password123");
  });

  it("正しいパスワードだけが一致する", () => {
    const stored = hashPassword("password123");
    expect(verifyPassword("password123", stored)).toBe(true);
    expect(verifyPassword("password124", stored)).toBe(false);
  });
});
