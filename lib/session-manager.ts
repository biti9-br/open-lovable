// Session/History Management
// Uses file-based storage (JSON files on server)

import fs from 'fs/promises';
import path from 'path';

export interface SavedSession {
    id: string;
    name: string;
    timestamp: string;
    thumbnail?: string;
    chatHistory: any[];
    files: Record<string, string>;
    sandboxConfig: any;
    systemInstructions: string[];
    metadata?: {
        lastModified: string;
        version: string;
    };
}

const HISTORY_DIR = path.join(process.cwd(), '.biti9-history');

// Ensure history directory exists
async function ensureHistoryDir() {
    try {
        await fs.access(HISTORY_DIR);
    } catch {
        await fs.mkdir(HISTORY_DIR, { recursive: true });
    }
}

// Get all saved sessions
export async function getAllSessions(): Promise<SavedSession[]> {
    await ensureHistoryDir();

    try {
        const files = await fs.readdir(HISTORY_DIR);
        const jsonFiles = files.filter(f => f.endsWith('.json'));

        const sessions: SavedSession[] = [];

        for (const file of jsonFiles) {
            try {
                const content = await fs.readFile(path.join(HISTORY_DIR, file), 'utf-8');
                const session = JSON.parse(content);
                sessions.push(session);
            } catch (error) {
                console.error(`Error reading session file ${file}:`, error);
            }
        }

        // Sort by timestamp, newest first
        return sessions.sort((a, b) =>
            new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
        );
    } catch (error) {
        console.error('Error getting sessions:', error);
        return [];
    }
}

// Get a specific session by ID
export async function getSession(id: string): Promise<SavedSession | null> {
    await ensureHistoryDir();

    try {
        const filePath = path.join(HISTORY_DIR, `${id}.json`);
        const content = await fs.readFile(filePath, 'utf-8');
        return JSON.parse(content);
    } catch (error) {
        console.error(`Error getting session ${id}:`, error);
        return null;
    }
}

// Save a session
export async function saveSession(session: SavedSession): Promise<boolean> {
    await ensureHistoryDir();

    try {
        const filePath = path.join(HISTORY_DIR, `${session.id}.json`);

        // Add metadata
        const sessionWithMetadata = {
            ...session,
            metadata: {
                lastModified: new Date().toISOString(),
                version: '1.0',
            },
        };

        await fs.writeFile(
            filePath,
            JSON.stringify(sessionWithMetadata, null, 2),
            'utf-8'
        );

        return true;
    } catch (error) {
        console.error('Error saving session:', error);
        return false;
    }
}

// Delete a session
export async function deleteSession(id: string): Promise<boolean> {
    await ensureHistoryDir();

    try {
        const filePath = path.join(HISTORY_DIR, `${id}.json`);
        await fs.unlink(filePath);
        return true;
    } catch (error) {
        console.error(`Error deleting session ${id}:`, error);
        return false;
    }
}

// Update session name
export async function updateSessionName(id: string, name: string): Promise<boolean> {
    const session = await getSession(id);
    if (!session) return false;

    session.name = name;
    return await saveSession(session);
}

// Get session count
export async function getSessionCount(): Promise<number> {
    const sessions = await getAllSessions();
    return sessions.length;
}

// Export session as JSON
export async function exportSession(id: string): Promise<string | null> {
    const session = await getSession(id);
    if (!session) return null;

    return JSON.stringify(session, null, 2);
}

// Import session from JSON
export async function importSession(jsonData: string): Promise<SavedSession | null> {
    try {
        const session = JSON.parse(jsonData) as SavedSession;

        // Generate new ID to avoid conflicts
        session.id = Date.now().toString();
        session.timestamp = new Date().toISOString();

        const success = await saveSession(session);
        return success ? session : null;
    } catch (error) {
        console.error('Error importing session:', error);
        return null;
    }
}
