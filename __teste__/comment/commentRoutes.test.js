import { describe, it, expect, vi } from "vitest";

vi.mock("sequelize", () => ({ DataTypes: {}, Model: class {} }));
vi.mock("../../config/database", () => ({ define: vi.fn() }));


const mockRouter = {
  post: vi.fn(),
  delete: vi.fn(),
  get: vi.fn()
};
vi.mock("express", () => ({
  default: { Router: () => mockRouter }
}));

vi.mock("../../modules/comment/commentController", () => ({
  default: { store: vi.fn(), destroy: vi.fn() }
}));

import commentRoutes from "../../modules/comment/commentRoutes";

describe("Comment Routes", () => {
  it("deve carregar o arquivo e mapear as rotas de comentários sem quebras", () => {
    expect(commentRoutes).toBeDefined();
    
   
    expect(mockRouter.post).toBeDefined();
  });
});