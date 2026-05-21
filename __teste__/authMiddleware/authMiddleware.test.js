import { describe, it, expect, vi } from "vitest";
import authMiddleware from "../../middlewares/auth"; 

describe("Auth Middleware", () => {
  it("deve permitir a continuação (chamar next) se o usuário estiver autenticado", () => {
    const req = {
      session: { user: { id: 1, username: "teste" } }
    };
    const res = {};
    const next = vi.fn();

    authMiddleware(req, res, next);

    expect(next).toHaveBeenCalled();
  });

  it("deve redirecionar para a tela de login se o usuário NÃO estiver autenticado", () => {
    const req = {
      session: {},
      flash: vi.fn()
    };
    const res = {
      redirect: vi.fn()
    };
    const next = vi.fn();

    authMiddleware(req, res, next);

    expect(res.redirect).toHaveBeenCalledWith("/login");
  });
});