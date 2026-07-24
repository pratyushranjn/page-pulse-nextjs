import axios, { AxiosResponse } from "axios";
import * as cheerio from "cheerio";

let response: AxiosResponse<string>;

export interface AuditReport {
    status: number;
    responseTime: number;
    title: string;
    metaDescription: string;
    h1Count: number;
    missingAltImages: number;
    wordCount: number;
}

export async function analyzeWebsite(url: string): Promise<AuditReport> {
    // Validate URL
    try {
        new URL(url);
    } catch {
        throw new Error("Invalid URL");
    }

    const start = Date.now();

    let response: AxiosResponse<string>;

    try {
        response = await axios.get(url, {
            timeout: 10000,
            headers: {
                "User-Agent": "Mozilla/5.0",
            },
        });
    } catch (error) {
        if (axios.isAxiosError(error)) {
            throw new Error(
                error.response
                    ? `Website returned ${error.response.status}`
                    : "Unable to reach website"
            );
        }

        throw error;
    }

    const end = Date.now();

    const contentType = response.headers["content-type"] as string;

    if (!contentType.includes("text/html")) {
        throw new Error("URL does not return an HTML page.");
    }

    const html = response.data;
    const $ = cheerio.load(html);

    const title = $("title").text().trim();
    const metaDescription =
        $('meta[name="description"]').attr("content") || "";
    const h1Count = $("h1").length;

    const missingAltImages = $("img")
        .filter((_, el) => !$(el).attr("alt"))
        .length;

    const bodyText = $("body").text().replace(/\s+/g, " ").trim();
    const wordCount = bodyText ? bodyText.split(" ").length : 0;

    return {
        status: response.status,
        responseTime: end - start,
        title,
        metaDescription,
        h1Count,
        missingAltImages,
        wordCount,
    };
}