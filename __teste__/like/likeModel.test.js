import { describe, it, expect, vi } from "vitest";


vi.mock("sequelize", () => ({
  DataTypes: {},
  Model: class {}
}));

vi.mock("../../config/database", () => ({
  define: vi.fn()
}));

import Like from "../../modules/like/likeModel";

describe("Like Model", () => {
  
  // Cenário 1: Instanciação válida
  it("deve criar uma instância de Like com chaves estrangeiras válidas", () => {
    const like = new Like({
      userId: 1,
      videoId: 10
    });
    
    expect(like.userId).toBe(1);
    expect(like.videoId).toBe(10);
  });

  
  it("deve reter o estado se o userId for nulo antes da validação do banco", () => {
    const like = new Like({
      videoId: 5
    });

    expect(like.userId).toBeUndefined();
    expect(like.videoId).toBe(5);
  });
});