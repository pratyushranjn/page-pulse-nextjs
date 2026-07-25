import { describe, expect, it, vi } from "vitest";
import { analyzeWebsite } from "../src/app/lib/analyzer";
import axios from "axios";

vi.mock("axios", async () => {
  return {
    default: {
      get: vi.fn(async (url: string) => {
        if (url === "https://example.com") {
          return {
            status: 200,
            data: `<!doctype html><html><head><title>Example Domain</title><meta name="description" content="Example website"></head><body><h1>Heading</h1><img src="a.png" alt="a"><img src="b.png"><p>Text content here.</p></body></html>`,
            headers: {
              "content-type": "text/html; charset=utf-8",
            },
          };
        }

        throw new Error("Unable to reach website");
      }),
    },
    isAxiosError: () => false,
  };
});

describe("analyzeWebsite", () => {
  it("returns a valid report for a simple HTML page", async () => {
    const report = await analyzeWebsite("https://example.com");

    expect(report.status).toBe(200);
    expect(report.title).toBe("Example Domain");
    expect(report.metaDescription).toBe("Example website");
    expect(report.h1Count).toBe(1);
    expect(report.missingAltImages).toBe(1);
    expect(report.wordCount).toBeGreaterThan(0);
  });

  it("throws an error for an invalid URL", async () => {
    await expect(analyzeWebsite("not-a-url")).rejects.toThrow("Invalid URL");
  });

  it("throws an error when the URL does not return HTML", async () => {
    vi.mocked(axios.get).mockImplementationOnce(async () => ({
      status: 200,
      data: "{}",
      headers: {
        "content-type": "application/json",
      },
    }));

    await expect(analyzeWebsite("https://example.com/non-html")).rejects.toThrow(
      "URL does not return an HTML page."
    );
  });
});
