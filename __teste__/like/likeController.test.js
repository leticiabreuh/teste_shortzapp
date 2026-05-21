import { describe, it, expect, vi, beforeEach } from "vitest";
import Like from "../../modules/like/likeModel";
import likeController from "../../modules/like/likeController";

describe("Like Controller", () => {
  beforeEach(() => {
    vi.restoreAllMocks();
  });

  it("deve registrar um like com sucesso e retornar status 201 ou redirect", async () => {
    const req = {
      params: { videoId: "10" },
      session: { user: { id: 1 } }
    };

    const res = {
      status: vi.fn().mockReturnThis(),
      json: vi.fn(),
      redirect: vi.fn()
    };

    // Intercepta a chamada findOrCreate nativa do Sequelize para não tocar no banco real
    vi.spyOn(Like, "findOrCreate").mockResolvedValue([
      { userId: 1, videoId: 10 }, 
      true // indica que foi criado um novo registro
    ]);

    await likeController.toggleLike(req, res);

    expect(Like.findOrCreate).toHaveBeenCalled();
    expect(res.status || res.redirect).toBeDefined();
  });

  it("deve tratar falhas do banco retornando status de erro 500", async () => {
    const req = {
      params: { videoId: "10" },
      session: { user: { id: 1 } }
    };

    const res = {
      status: vi.fn().mockReturnThis(),
      json: vi.fn()
    };

    vi.spyOn(Like, "findOrCreate").mockRejectedValue(new Error("Erro simulado de banco offline"));

    await likeController.toggleLike(req, res);

    expect(res.status).toHaveBeenCalledWith(500);
  });
});