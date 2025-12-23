import { NextRequest, NextResponse } from 'next/server';
import { nanoid } from 'nanoid';

// Store for initialization sessions (in production, use Redis or database)
const initSessions = new Map<string, { prompt: string; timestamp: number }>();

// Clean up old sessions (older than 1 hour)
function cleanupOldSessions() {
    const oneHourAgo = Date.now() - (60 * 60 * 1000);
    for (const [sessionId, data] of initSessions.entries()) {
        if (data.timestamp < oneHourAgo) {
            initSessions.delete(sessionId);
        }
    }
}

export async function POST(request: NextRequest) {
    try {
        const { prompt, apiKey } = await request.json();

        if (!prompt || typeof prompt !== 'string') {
            return NextResponse.json(
                { error: 'Prompt is required and must be a string' },
                { status: 400 }
            );
        }

        // Optional: Validate API key for security
        // For now, we'll accept any request, but in production you should validate
        // const validApiKey = process.env.BITI9_API_KEY;
        // if (apiKey !== validApiKey) {
        //   return NextResponse.json(
        //     { error: 'Invalid API key' },
        //     { status: 401 }
        //   );
        // }

        // Clean up old sessions
        cleanupOldSessions();

        // Create a new session
        const sessionId = nanoid();
        initSessions.set(sessionId, {
            prompt,
            timestamp: Date.now(),
        });

        // Build the generation URL
        const baseUrl = request.nextUrl.origin;
        const generationUrl = `${baseUrl}/generation?init=${sessionId}`;

        return NextResponse.json({
            success: true,
            sessionId,
            url: generationUrl,
            message: 'Initialization session created successfully',
        });

    } catch (error: any) {
        console.error('Init generation error:', error);
        return NextResponse.json(
            { error: error.message || 'Failed to initialize generation' },
            { status: 500 }
        );
    }
}

export async function GET(request: NextRequest) {
    try {
        const sessionId = request.nextUrl.searchParams.get('session');

        if (!sessionId) {
            return NextResponse.json(
                { error: 'Session ID is required' },
                { status: 400 }
            );
        }

        const session = initSessions.get(sessionId);

        if (!session) {
            return NextResponse.json(
                { error: 'Session not found or expired' },
                { status: 404 }
            );
        }

        // Delete session after retrieval (one-time use)
        initSessions.delete(sessionId);

        return NextResponse.json({
            success: true,
            prompt: session.prompt,
        });

    } catch (error: any) {
        console.error('Get init session error:', error);
        return NextResponse.json(
            { error: error.message || 'Failed to retrieve session' },
            { status: 500 }
        );
    }
}
