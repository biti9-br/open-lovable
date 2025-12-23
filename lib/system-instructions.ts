// System Instructions Storage and Management
// Uses LocalStorage for client-side storage

export interface SystemInstruction {
    id: string;
    title: string;
    content: string;
    enabled: boolean;
    createdAt: string;
    updatedAt: string;
}

const STORAGE_KEY = 'biti9_system_instructions';

// Get all system instructions
export function getSystemInstructions(): SystemInstruction[] {
    if (typeof window === 'undefined') return [];

    try {
        const stored = localStorage.getItem(STORAGE_KEY);
        if (!stored) return [];
        return JSON.parse(stored);
    } catch (error) {
        console.error('Error loading system instructions:', error);
        return [];
    }
}

// Get only enabled instructions
export function getEnabledInstructions(): SystemInstruction[] {
    return getSystemInstructions().filter(instruction => instruction.enabled);
}

// Get formatted instructions for AI context
export function getFormattedInstructions(): string {
    const enabled = getEnabledInstructions();
    if (enabled.length === 0) return '';

    return enabled.map(instruction => instruction.content).join('\n\n');
}

// Save all instructions
function saveInstructions(instructions: SystemInstruction[]): void {
    if (typeof window === 'undefined') return;

    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(instructions));
    } catch (error) {
        console.error('Error saving system instructions:', error);
        throw new Error('Failed to save instructions');
    }
}

// Create new instruction
export function createInstruction(title: string, content: string): SystemInstruction {
    const instructions = getSystemInstructions();

    const newInstruction: SystemInstruction = {
        id: Date.now().toString(),
        title,
        content,
        enabled: true,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
    };

    instructions.push(newInstruction);
    saveInstructions(instructions);

    return newInstruction;
}

// Update instruction
export function updateInstruction(id: string, updates: Partial<SystemInstruction>): SystemInstruction | null {
    const instructions = getSystemInstructions();
    const index = instructions.findIndex(i => i.id === id);

    if (index === -1) return null;

    instructions[index] = {
        ...instructions[index],
        ...updates,
        updatedAt: new Date().toISOString(),
    };

    saveInstructions(instructions);
    return instructions[index];
}

// Delete instruction
export function deleteInstruction(id: string): boolean {
    const instructions = getSystemInstructions();
    const filtered = instructions.filter(i => i.id !== id);

    if (filtered.length === instructions.length) return false;

    saveInstructions(filtered);
    return true;
}

// Toggle instruction enabled state
export function toggleInstruction(id: string): SystemInstruction | null {
    const instructions = getSystemInstructions();
    const instruction = instructions.find(i => i.id === id);

    if (!instruction) return null;

    return updateInstruction(id, { enabled: !instruction.enabled });
}

// Initialize with default instructions if none exist
export function initializeDefaultInstructions(): void {
    const existing = getSystemInstructions();
    if (existing.length > 0) return;

    const defaults: Omit<SystemInstruction, 'id' | 'createdAt' | 'updatedAt'>[] = [
        {
            title: 'BITI9 Code Style',
            content: 'Always generate clean, well-documented code following modern best practices. Use TypeScript when possible and include proper error handling.',
            enabled: true,
        },
        {
            title: 'Responsive Design',
            content: 'Ensure all UI components are fully responsive and work well on mobile, tablet, and desktop devices. Use Tailwind CSS for styling.',
            enabled: true,
        },
    ];

    defaults.forEach(instruction => {
        createInstruction(instruction.title, instruction.content);
    });
}
