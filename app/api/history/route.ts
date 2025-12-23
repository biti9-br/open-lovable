import { NextRequest, NextResponse } from 'next/server';
import {
    getAllSessions,
    getSession,
    saveSession,
    deleteSession,
    updateSessionName,
    type SavedSession,
} from '@/lib/session-manager';

// GET /api/history - Get all sessions
// GET /api/history?id=xxx - Get specific session
export async function GET(request: NextRequest) {
    try {
        const sessionId = request.nextUrl.searchParams.get('id');

        if (sessionId) {
            const session = await getSession(sessionId);

            if (!session) {
                return NextResponse.json(
                    { error: 'Session not found' },
                    { status: 404 }
                );
            }

            return NextResponse.json({ success: true, session });
        }

        // Get all sessions
        const sessions = await getAllSessions();
        return NextResponse.json({ success: true, sessions });

    } catch (error: any) {
        console.error('Get history error:', error);
        return NextResponse.json(
            { error: error.message || 'Failed to get history' },
            { status: 500 }
        );
    }
}

// POST /api/history - Save new session
export async function POST(request: NextRequest) {
    try {
        const session: SavedSession = await request.json();

        if (!session.id || !session.name) {
            return NextResponse.json(
                { error: 'Session ID and name are required' },
                { status: 400 }
            );
        }

        const success = await saveSession(session);

        if (!success) {
            throw new Error('Failed to save session');
        }

        return NextResponse.json({
            success: true,
            message: 'Session saved successfully',
            sessionId: session.id,
        });

    } catch (error: any) {
        console.error('Save history error:', error);
        return NextResponse.json(
            { error: error.message || 'Failed to save session' },
            { status: 500 }
        );
    }
}

// PUT /api/history - Update session name
export async function PUT(request: NextRequest) {
    try {
        const { id, name } = await request.json();

        if (!id || !name) {
            return NextResponse.json(
                { error: 'Session ID and name are required' },
                { status: 400 }
            );
        }

        const success = await updateSessionName(id, name);

        if (!success) {
            return NextResponse.json(
                { error: 'Session not found or update failed' },
                { status: 404 }
            );
        }

        return NextResponse.json({
            success: true,
            message: 'Session updated successfully',
        });

    } catch (error: any) {
        console.error('Update history error:', error);
        return NextResponse.json(
            { error: error.message || 'Failed to update session' },
            { status: 500 }
        );
    }
}

// DELETE /api/history?id=xxx - Delete session
export async function DELETE(request: NextRequest) {
    try {
        const sessionId = request.nextUrl.searchParams.get('id');

        if (!sessionId) {
            return NextResponse.json(
                { error: 'Session ID is required' },
                { status: 400 }
            );
        }

        const success = await deleteSession(sessionId);

        if (!success) {
            return NextResponse.json(
                { error: 'Session not found or delete failed' },
                { status: 404 }
            );
        }

        return NextResponse.json({
            success: true,
            message: 'Session deleted successfully',
        });

    } catch (error: any) {
        console.error('Delete history error:', error);
        return NextResponse.json(
            { error: error.message || 'Failed to delete session' },
            { status: 500 }
        );
    }
}
