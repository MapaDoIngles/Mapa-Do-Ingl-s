import { act, createElement } from "react";
import { createRoot } from "react-dom/client";
import { it, expect, vi } from "vitest";
import { Route } from "../routes/index";
import { entranceStorageKey } from "../components/SimpleEntrance";
import { teach } from "../lib/alfred/engine";
vi.mock("../lib/teacher", () => ({
  askTeacher: async ({ data }: any) => teach(data.message, data.profile, data.state),
}));
it("abre as seis abas, mantém os bloqueios e usa um comando no chat", async () => {
  Object.assign(globalThis, {
    IS_REACT_ACT_ENVIRONMENT: true,
    IntersectionObserver: class {
      observe() {}
      disconnect() {}
    },
  });
  localStorage.setItem(entranceStorageKey, JSON.stringify({ name: "Ana" }));
  localStorage.setItem(
    "mdi.study.v1",
    JSON.stringify({ answers: ["Estou começando", "Viagem", "10 minutos", "Fala"] }),
  );
  const el = document.createElement("div");
  document.body.append(el);
  const root = createRoot(el);
  const page = Route.options.component!;
  const buttons = () => Array.from(el.querySelectorAll("button"));
  async function click(b: HTMLButtonElement | undefined) {
    expect(b).toBeDefined();
    await act(async () => {
      b!.click();
    });
  }
  try {
    await act(async () => {
      root.render(createElement(page));
    });
    const names = Array.from(el.querySelectorAll(".notebook-card strong"), (e) => e.textContent);
    expect(names).toHaveLength(6);
    for (const name of names) {
      await click(
        buttons().find(
          (b) => b.classList.contains("notebook-card") && b.textContent.includes(name!),
        ),
      );
      expect(el.querySelector(".notebook-home")).toBeNull();
      if (name === "Mapas do Inglês Falado") expect(el.textContent).toMatch(/Plano Fluência/);
      if (name === "360 Mapas Falados") expect(el.textContent).toMatch(/Plano Fluência/);
      if (name === "200 Comandos") {
        await act(async () => {
          await import("../components/CommandsPage");
        });
        await click(buttons().find((b) => /Usar no chat/i.test(b.textContent)));
        expect(el.querySelector("textarea")?.value).toBeTruthy();
        await act(async () => {
          el.querySelector("form")!.dispatchEvent(
            new Event("submit", { bubbles: true, cancelable: true }),
          );
        });
        expect(localStorage.getItem("mdi.alfred.v1.Ana")).toContain("assistant");
      }
      await click(
        buttons().find((b) => /voltar/i.test(b.getAttribute("aria-label") || b.textContent)),
      );
    }
  } finally {
    await act(async () => root.unmount());
    el.remove();
    localStorage.clear();
  }
});
