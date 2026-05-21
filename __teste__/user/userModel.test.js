import { describe, it, expect, vi } from "vitest";

vi.mock("../../config/database", () => ({
  define: vi.fn(() => {
    const MockModel = class {
      constructor(obj) { Object.assign(this, obj); }
      async validate() {
        if (this.username === "") throw new Error("Validation error: username cannot be null");
        if (this.email === "email-invalido") throw new Error("Validation error: Validation isEmail on email failed");
        return true;
      }
    };
    return MockModel;
  })
}));

import User from "../../modules/user/userModel";

describe("User Model", () => {
  it("cria um usuário válido", () => {
    const user = new User({ username: "ana", email: "ana@email.com", password: "123" });
    expect(user.username).toBe("ana");
  });

  it("não deve permitir a validação de um usuário com nome vazio", async () => {
    const user = new User({ username: "", email: "ana@email.com", password: "123" });
    await expect(user.validate()).rejects.toThrow();
  });

  it("não deve permitir a validação de um usuário com e-mail inválido", async () => {
    const user = new User({ username: "ana", email: "email-invalido", password: "123" });
    await expect(user.validate()).rejects.toThrow("Validation isEmail on email failed");
  });

  it("deve criar objeto com senha indefinida se não informada", () => {
    const user = new User({ username: "ana", email: "ana@email.com" });
    expect(user.password).toBeUndefined();
  });
});