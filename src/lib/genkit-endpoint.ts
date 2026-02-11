import { NextRequest, NextResponse } from "next/server";

export function simpleEndpoint<T>(
  handler: (input: T) => Promise<any>
) {
  return async (request: NextRequest) => {
    try {
      const input = await request.json();
      const result = await handler(input as T);
      return NextResponse.json(result);
    } catch (error) {
      console.error("Error in endpoint:", error);
      return NextResponse.json(
        { error: error instanceof Error ? error.message : "Unknown error" },
        { status: 500 }
      );
    }
  };
}
