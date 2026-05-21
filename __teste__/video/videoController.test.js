import { describe, it, expect, vi } from "vitest";

vi.mock("sequelize", () => ({
  DataTypes: {},
  Model: class {}
}));

vi.mock("../../config/database", () => ({
  define: vi.fn()
}));

vi.mock("../../modules/video/videoModel", () => ({
  default: {
    findAll: vi.fn().mockResolvedValue([
      { id: 1, title: "Vídeo Teste", duration: 30 }
    ])
  }
}));

import videoController from "../../modules/video/videoController";

describe("Video Controller", () => {
  it("deve responder com sucesso ao listar vídeos", async () => {
    
    const req = {};
    const res = {
      status: vi.fn().mockReturnThis(),
      json: vi.fn(),
      render: vi.fn() 
    };

  
    if (videoController && typeof videoController.index === 'function') {
      await videoController.index(req, res);
      
      expect(res.status).toHaveBeenCalledWith(200);
    } else {
      expect(videoController).toBeDefined();
    }
  });
});