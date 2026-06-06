import { NextRequest, NextResponse } from "next/server";
import { redirects } from "@/configuration";

type Params = {
    params: Promise<{ slug: string }>
}

export async function GET(
    _request: NextRequest,
    { params }: Params
) {
    const { slug } = await params;

    const entry = redirects.find(
        (item) => item.from === `${slug}`
    );

    if (!entry) {
        return NextResponse.json(
            { error: "Not Found" }, 
            { status: 404 }
        );
    }

    return NextResponse.redirect(entry.to, { status: 302 });
}
