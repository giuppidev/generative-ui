import { afterEach, describe, expect, it, vi } from "vitest";
import { POST } from "./route";

describe("CopilotKit runtime route", () => {
  afterEach(() => vi.unstubAllEnvs());

  it("serves runtime info through the v2 single-route protocol", async () => {
    vi.stubEnv("OPENAI_API_KEY", "test-key");

    const response = await POST(
      new Request("http://localhost/api/copilotkit", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ method: "info", params: {}, body: {} }),
      }),
    );

    expect(response.status).toBe(200);
    await expect(response.json()).resolves.toMatchObject({
      agents: { taskAgent: { name: "taskAgent" } },
    });
  });
});
