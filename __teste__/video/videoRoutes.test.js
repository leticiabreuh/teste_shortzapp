import { describe, it, expect, vi } from "vitest";

vi.mock("sequelize", () => ({ DataTypes: {}, Model: class {} }));
vi.mock("../../config/database", () => ({ define: vi.fn() }));

const mockRouter = {
  get: vi.fn(),
  post: vi.fn()
};
vi.mock("express", () => ({
  default: { Router: () => mockRouter }
}));

vi.mock("../../modules/video/videoController", () => ({
  default: {
    index: vi.fn(),
    store: vi.fn()
  }
}));

import videoRoutes from "../../modules/video/videoRoutes";

describe("Video Routes", () => {
  it("deve configurar as rotas de vídeo corretamente", () => {
    expect(videoRoutes).toBeDefined();
    
    
    expect(mockRouter.get).toHaveBeenCalled;
    expect(mockRouter.post).toHaveBeenCalled;
  });
});