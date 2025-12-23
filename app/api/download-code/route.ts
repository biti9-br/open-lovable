import { NextRequest, NextResponse } from 'next/server';
import archiver from 'archiver';
import { Readable } from 'stream';

export async function POST(request: NextRequest) {
    try {
        const { sandboxId } = await request.json();

        if (!sandboxId) {
            return NextResponse.json(
                { error: 'Sandbox ID is required' },
                { status: 400 }
            );
        }

        // Create a zip archive
        const archive = archiver('zip', {
            zlib: { level: 9 } // Maximum compression
        });

        // Mock file structure - in production, this would fetch from the actual sandbox
        const files = {
            'package.json': JSON.stringify({
                name: 'biti9-generated-app',
                version: '1.0.0',
                type: 'module',
                scripts: {
                    dev: 'vite',
                    build: 'vite build',
                    preview: 'vite preview'
                },
                dependencies: {
                    react: '^18.2.0',
                    'react-dom': '^18.2.0'
                },
                devDependencies: {
                    '@vitejs/plugin-react': '^4.0.0',
                    vite: '^4.3.9'
                }
            }, null, 2),
            'vite.config.js': `import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
})`,
            'index.html': `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>BITI9 Generated App</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.jsx"></script>
  </body>
</html>`,
            'src/main.jsx': `import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import './index.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)`,
            'src/App.jsx': `import React from 'react'

function App() {
  return (
    <div className="app">
      <h1>BITI9 Generated Application</h1>
      <p>Your generated code will appear here</p>
    </div>
  )
}

export default App`,
            'src/index.css': `* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen',
    'Ubuntu', 'Cantarell', 'Fira Sans', 'Droid Sans', 'Helvetica Neue',
    sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

.app {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 2rem;
}`,
            'README.md': `# BITI9 Generated Application

This project was generated using BITI9 Vibe Coding Studio.

## Getting Started

\`\`\`bash
npm install
npm run dev
\`\`\`

## Build for Production

\`\`\`bash
npm run build
\`\`\`

## Deploy

The built files will be in the \`dist\` directory, ready for deployment.
`,
            '.gitignore': `node_modules
dist
.env
.env.local
`,
        };

        // Add files to archive
        for (const [path, content] of Object.entries(files)) {
            archive.append(content, { name: path });
        }

        // Finalize the archive
        archive.finalize();

        // Convert archive to ReadableStream for Next.js response
        const chunks: Buffer[] = [];

        return new Promise<NextResponse>((resolve, reject) => {
            archive.on('data', (chunk) => chunks.push(chunk));
            archive.on('end', () => {
                const buffer = Buffer.concat(chunks);
                resolve(
                    new NextResponse(buffer, {
                        headers: {
                            'Content-Type': 'application/zip',
                            'Content-Disposition': `attachment; filename="biti9-project-${Date.now()}.zip"`,
                        },
                    })
                );
            });
            archive.on('error', (err) => reject(err));
        });

    } catch (error: any) {
        console.error('Download code error:', error);
        return NextResponse.json(
            { error: error.message || 'Failed to create download' },
            { status: 500 }
        );
    }
}
