import { spawn, type ChildProcess } from "node:child_process";
import { afterAll, beforeAll, describe, expect, it } from "vitest";

const PORT = process.env.PORT ?? "3100";
const BASE_URL = `http://localhost:${PORT}`;

let server: ChildProcess;

async function waitForServer() {
  const deadline = Date.now() + 30_000;

  while (Date.now() < deadline) {
    try {
      await fetch(BASE_URL);
      return;
    } catch {
      await new Promise((resolve) => setTimeout(resolve, 500));
    }
  }

  throw new Error(`Servidor não respondeu em ${BASE_URL}`);
}

beforeAll(async () => {
  server = spawn("node", [
    "node_modules/next/dist/bin/next",
    "start",
    "-p",
    PORT,
  ]);
  await waitForServer();
}, 60_000);

afterAll(() => {
  server?.kill();
});

describe("home", () => {
  it("retorna status 200 OK", async () => {
    const response = await fetch(BASE_URL);

    expect(response.status).toBe(200);
  });

  it('mostra "Trabalho em andamento"', async () => {
    const response = await fetch(BASE_URL);
    const html = await response.text();

    expect(html).toMatch(/<h1[^>]*>Trabalho em andamento<\/h1>/);
  });
});

describe("endereço desconhecido", () => {
  it("retorna status 404", async () => {
    const response = await fetch(`${BASE_URL}/pagina-inexistente`);

    expect(response.status).toBe(404);
  });
});
