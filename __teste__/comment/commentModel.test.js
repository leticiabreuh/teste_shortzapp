import { describe, it, expect, vi } from "vitest";

vi.mock("sequelize", () => ({ DataTypes: {}, Model: class {} }));
vi.mock("../../config/database", () => ({ define: vi.fn() }));

import Comment from "../../modules/comment/commentModel";

describe("Comment Model", () => {
  it("deve instanciar um comentário válido com texto, usuário e vídeo", () => {
    const comment = new Comment({
      content: "Muito bom esse short!",
      userId: 1,
      videoId: 10
    });
    
    expect(comment.content).toBe("Muito bom esse short!");
    expect(comment.userId).toBe(1);
    expect(comment.videoId).toBe(10);
  });

  it("deve reter uma string vazia se o comentário for enviado sem texto", () => {
    const comment = new Comment({
      content: "",
      userId: 1,
      videoId: 10
    });
    
    expect(comment.content).toBe("");
  });
});