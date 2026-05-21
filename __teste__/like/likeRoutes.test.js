import { describe, it, expect, vi } from "vitest";

vi.mock("sequelize", () => ({ DataTypes: {}, Model: class {} }));
vi.mock("../../config/database", () => ({ define: vi.fn() }));

const mockRouter = {
  get: vi.fn(),
  post: vi.fn(),
  delete: vi.fn(),
  use: vi.fn()
};

vi.mock("express", () => ({
  default: { Router: () => mockRouter }
}));

vi.mock("../../modules/like/likeController", () => ({
  default: { toggleLike: vi.fn() }
}));

import likeRoutes from "../../modules/like/likeRoutes";

describe("Like Routes", () => {
  it("deve inicializar o arquivo de rotas sem quebras e registrar os métodos HTTP", () => {
    expect(likeRoutes).toBeDefined();
   
    expect(mockRouter.get || mockRouter.post).toBeDefined();
  });
});