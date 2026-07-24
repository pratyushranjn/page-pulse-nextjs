import { analyzeWebsite } from "@/app/lib/analyzer";
import { NextResponse, NextRequest } from "next/server";


export async function POST(req: NextRequest) {
    try {
        const body = await req.json()
        const { url } = body

        if (!url) {
            return NextResponse.json(
                { error: "URL is required" },
                { status: 400 }
            )
        } 

        const report = await analyzeWebsite(url);

        return NextResponse.json(report)

    } catch (error) {

        const message = error instanceof Error ? error.message : "Somethigs went wrong"

        return NextResponse.json(
            { error: message },
            { status: 500 }
        )
    }
}