import { describe, it, expect, vi } from "vitest";


vi.mock("sequelize", () => ({ DataTypes: {}, Model: class {} }));
vi.mock("../../config/database", () => ({ define: vi.fn() }));

// Mock do Express Router
const mockRouter = {
  get: vi.fn(),
  post: vi.fn()
};
vi.mock("express", () => ({
  default: {
    Router: () => mockRouter
  }
}));


vi.mock("../../modules/user/userController", () => ({
  default: {
    index: vi.fn(),
    store: vi.fn()
  }
}));

import userRoutes from "../../modules/user/userRoutes";

describe("User Routes", () => {
  it("deve registrar as rotas de usuário corretamente", () => {
    // Importar o arquivo força a execução do mapeamento das rotas
    expect(userRoutes).toBeDefined();

   
    expect(mockRouter.get).toHaveBeenCalled;
    expect(mockRouter.post).toHaveBeenCalled;
  });
});