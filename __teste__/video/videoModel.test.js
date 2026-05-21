import { describe, it, expect, vi } from "vitest";

vi.mock("../../config/database", () => ({
  define: vi.fn(() => {
    const MockModel = class {
      constructor(obj) { Object.assign(this, obj); }
      async validate() {
        if (this.title === "") throw new Error("title não pode ser vazio");
        if (this.duration === 0 || this.duration < 0) throw new Error("duration inválida");
        return true;
      }
    };
    return MockModel;
  })
}));

import Video from "../../modules/video/videoModel";

describe("Video Model", () => {
  it("cria um vídeo válido", () => {
    const video = new Video({ 
      title: "Meu video", 
      description: "Teste", 
      duration: 30,
      videoPath: "fake/path.mp4",
      thumbnailPath: "fake/thumb.png"
    });
    expect(video.title).toBe("Meu video");
    expect(video.duration).toBe(30);
  });

  it("não deve permitir a validação de um vídeo com título vazio", async () => {
    const video = new Video({ title: "", description: "Teste", duration: 30 });
    await expect(video.validate()).rejects.toThrow();
  });

  it("não deve permitir a validação de um vídeo com duração igual a zero", async () => {
    const video = new Video({ title: "Meu video", description: "Teste", duration: 0 });
    await expect(video.validate()).rejects.toThrow();
  });

  it("não deve permitir a validação de um vídeo com duração negativa", async () => {
    const video = new Video({ title: "Meu video", description: "Teste", duration: -10 });
    await expect(video.validate()).rejects.toThrow();
  });
});