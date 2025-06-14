import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Download, FileText, Folder, Package, CheckCircle } from 'lucide-react';

interface DownloadProjectModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const DownloadProjectModal: React.FC<DownloadProjectModalProps> = ({ isOpen, onClose }) => {
  const [downloadingAll, setDownloadingAll] = useState(false);
  const [downloadedFiles, setDownloadedFiles] = useState<Set<string>>(new Set());

  // Project files with their content
  const projectFiles: { [key: string]: { content: string; folder?: string } } = {
    'package.json': {
      content: `{
  "name": "document-processing-center",
  "private": true,
  "version": "0.0.0",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "lint": "eslint .",
    "preview": "vite preview"
  },
  "dependencies": {
    "date-fns": "^2.30.0",
    "framer-motion": "^11.1.15",
    "lucide-react": "^0.344.0",
    "react": "^18.3.1",
    "react-datepicker": "^6.3.2",
    "react-dom": "^18.3.1",
    "react-pdf": "latest",
    "smartystreets-javascript-sdk": "latest"
  },
  "devDependencies": {
    "@eslint/js": "^9.9.1",
    "@types/react": "^18.3.5",
    "@types/react-datepicker": "^4.19.6",
    "@types/react-dom": "^18.3.0",
    "@types/react-pdf": "^7.0.0",
    "@vitejs/plugin-react": "^4.3.1",
    "autoprefixer": "^10.4.18",
    "eslint": "^8.57.0",
    "eslint-plugin-react-hooks": "^5.1.0-rc.0",
    "eslint-plugin-react-refresh": "^0.4.11",
    "globals": "^15.9.0",
    "postcss": "^8.4.35",
    "tailwindcss": "^3.4.1",
    "typescript": "^5.5.3",
    "typescript-eslint": "^8.3.0",
    "vite": "^5.4.2"
  }
}`
    },
    'vite.config.ts': {
      content: `import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  optimizeDeps: {
    exclude: ['lucide-react'],
  },
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
    emptyOutDir: true,
    sourcemap: true,
    rollupOptions: {
      output: {
        manualChunks: {
          react: ['react', 'react-dom'],
          'framer-motion': ['framer-motion'],
        },
      },
    },
  },
});`
    },
    'tailwind.config.js': {
      content: `/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {},
  },
  plugins: [],
};`
    },
    'tsconfig.json': {
      content: `{
  "files": [],
  "references": [
    { "path": "./tsconfig.app.json" },
    { "path": "./tsconfig.node.json" }
  ]
}`
    },
    'tsconfig.app.json': {
      content: `{
  "compilerOptions": {
    "target": "ES2020",
    "useDefineForClassFields": true,
    "lib": ["ES2020", "DOM", "DOM.Iterable"],
    "module": "ESNext",
    "skipLibCheck": true,

    /* Bundler mode */
    "moduleResolution": "bundler",
    "allowImportingTsExtensions": true,
    "isolatedModules": true,
    "moduleDetection": "force",
    "noEmit": true,
    "jsx": "react-jsx",

    /* Linting */
    "strict": true,
    "noUnusedLocals": true,
    "noUnusedParameters": true,
    "noFallthroughCasesInSwitch": true
  },
  "include": ["src"]
}`
    },
    'tsconfig.node.json': {
      content: `{
  "compilerOptions": {
    "target": "ES2022",
    "lib": ["ES2023"],
    "module": "ESNext",
    "skipLibCheck": true,

    /* Bundler mode */
    "moduleResolution": "bundler",
    "allowImportingTsExtensions": true,
    "isolatedModules": true,
    "moduleDetection": "force",
    "noEmit": true,

    /* Linting */
    "strict": true,
    "noUnusedLocals": true,
    "noUnusedParameters": true,
    "noFallthroughCasesInSwitch": true
  },
  "include": ["vite.config.ts"]
}`
    },
    'postcss.config.js': {
      content: `export default {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
};`
    },
    'eslint.config.js': {
      content: `import js from '@eslint/js';
import globals from 'globals';
import reactHooks from 'eslint-plugin-react-hooks';
import reactRefresh from 'eslint-plugin-react-refresh';
import tseslint from 'typescript-eslint';

export default tseslint.config(
  { ignores: ['dist'] },
  {
    extends: [js.configs.recommended, ...tseslint.configs.recommended],
    files: ['**/*.{ts,tsx}'],
    languageOptions: {
      ecmaVersion: 2020,
      globals: globals.browser,
    },
    plugins: {
      'react-hooks': reactHooks,
      'react-refresh': reactRefresh,
    },
    rules: {
      ...reactHooks.configs.recommended.rules,
      'react-refresh/only-export-components': [
        'warn',
        { allowConstantExport: true },
      ],
    },
  }
);`
    },
    'index.html': {
      content: `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <link rel="icon" type="image/svg+xml" href="/vite.svg" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Document Processing Center</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>`
    },
    'README.md': {
      content: `# Document Processing Center

## Overview

Document Processing Center is a sophisticated web application for managing, processing, and analyzing various types of documents within an insurance claims workflow. The application provides intelligent document classification, data extraction, routing capabilities, and integration with medical record services.

## Features

- **Document Processing Workflow**: Automated conversion of emails and attachments into structured data
- **AI-Powered Analysis**: Integration with ArcuityVizion AI for document classification and data extraction
- **Real-time Document Viewing**: Interactive PDF viewer with annotations and editing capabilities
- **QME Review Scheduling**: Tools for scheduling qualified medical examiner reviews
- **Document Gathering Automation**: Intelligent document collection from various sources
- **Email Integration**: Email inbox simulation for receiving and processing documents
- **Address Verification**: Integration with SmartyStreets API for address validation
- **Examiner & Supervisor Views**: Different workflow views based on user roles

## Technology Stack

- **Frontend Framework**: React 18.3.1 with TypeScript
- **Styling**: Tailwind CSS for responsive design
- **Animation**: Framer Motion for fluid animations and transitions
- **Icons**: Lucide React for SVG icons
- **PDF Handling**: React-PDF for document viewing
- **Date Management**: Date-fns and React-DatePicker for date selection and manipulation
- **Address Validation**: SmartyStreets JavaScript SDK for address verification

## Installation

1. Clone the repository
2. Install dependencies: \`npm install\`
3. Start the development server: \`npm run dev\`

## Usage

### Document Processing Workflow

1. Click "Start Analysis" to begin the demonstration.
2. Navigate through the inbox to select an email.
3. Click "Process Document" to see the AI-powered document processing animation.
4. Once processing is complete, view the structured data and document classification results.
5. Use the QME Review section to schedule document reviews with medical examiners.

## Building for Production

To build the application for production:

\`\`\`bash
npm run build
\`\`\`

This will generate optimized assets in the \`dist\` directory.`
    },
    'src/main.tsx': {
      content: `import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import './index.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>
);`,
      folder: 'src'
    },
    'src/index.css': {
      content: `@tailwind base;
@tailwind components;
@tailwind utilities;`,
      folder: 'src'
    },
    'src/vite-env.d.ts': {
      content: `/// <reference types="vite/client" />`,
      folder: 'src'
    },
    '.gitignore': {
      content: `# Logs
logs
*.log
npm-debug.log*
yarn-debug.log*
yarn-error.log*
pnpm-debug.log*
lerna-debug.log*

node_modules
dist
dist-ssr
*.local

# Editor directories and files
.vscode/*
!.vscode/extensions.json
.idea
.DS_Store
*.suo
*.ntvs*
*.njsproj
*.sln
*.sw?

# Environment variables
.env
.env.local
.env.development.local
.env.test.local
.env.production.local`
    }
  };

  // Function to download a single file
  const downloadFile = (filename: string, content: string) => {
    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    
    setDownloadedFiles(prev => new Set([...prev, filename]));
  };

  // Function to download all files with a delay
  const downloadAllFiles = async () => {
    setDownloadingAll(true);
    const files = Object.entries(projectFiles);
    
    for (let i = 0; i < files.length; i++) {
      const [filename, { content }] = files[i];
      downloadFile(filename, content);
      
      // Add a small delay between downloads to prevent browser blocking
      if (i < files.length - 1) {
        await new Promise(resolve => setTimeout(resolve, 500));
      }
    }
    
    setDownloadingAll(false);
  };

  // Create installation script
  const createInstallScript = () => {
    const script = `#!/bin/bash
# Document Processing Center Setup Script

echo "Setting up Document Processing Center..."

# Create project directory
mkdir -p document-processing-center
cd document-processing-center

# Create src directory
mkdir -p src/components

echo "Installing dependencies..."
npm install

echo "Setup complete! Run 'npm run dev' to start the development server."
`;
    
    downloadFile('setup.sh', script);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 bg-black bg-opacity-50 flex items-center justify-center"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.9, y: 20 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.9, y: 20 }}
            className="bg-white rounded-lg shadow-xl max-w-4xl w-full max-h-[80vh] overflow-auto m-4"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="bg-blue-600 text-white p-4 rounded-t-lg flex items-center justify-between">
              <div className="flex items-center">
                <Package className="mr-2" size={24} />
                <h2 className="text-xl font-semibold">Download Project Files</h2>
              </div>
              <button
                onClick={onClose}
                className="text-white p-1 hover:bg-blue-700 rounded-full transition-colors"
              >
                <X size={24} />
              </button>
            </div>

            {/* Content */}
            <div className="p-6">
              <div className="mb-6">
                <h3 className="text-lg font-semibold mb-2">Download Options</h3>
                <p className="text-gray-600 mb-4">
                  Download all project files individually. After downloading, create a new project folder and place all files in the appropriate structure.
                </p>
                
                <div className="flex gap-4 mb-6">
                  <button
                    onClick={downloadAllFiles}
                    disabled={downloadingAll}
                    className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <Download size={18} className="mr-2" />
                    {downloadingAll ? 'Downloading...' : 'Download All Files'}
                  </button>
                  
                  <button
                    onClick={createInstallScript}
                    className="flex items-center px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700"
                  >
                    <FileText size={18} className="mr-2" />
                    Download Setup Script
                  </button>
                </div>
              </div>

              {/* File List */}
              <div className="mb-6">
                <h4 className="font-semibold mb-3">Project Files ({Object.keys(projectFiles).length} files)</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 max-h-96 overflow-y-auto">
                  {Object.entries(projectFiles).map(([filename, { content, folder }]) => (
                    <div
                      key={filename}
                      className="flex items-center justify-between p-3 border rounded-md hover:bg-gray-50"
                    >
                      <div className="flex items-center">
                        {folder ? (
                          <Folder size={16} className="text-yellow-500 mr-2" />
                        ) : (
                          <FileText size={16} className="text-blue-500 mr-2" />
                        )}
                        <span className="text-sm">
                          {folder && <span className="text-gray-500">{folder}/</span>}
                          {filename}
                        </span>
                        {downloadedFiles.has(filename) && (
                          <CheckCircle size={14} className="text-green-500 ml-2" />
                        )}
                      </div>
                      <button
                        onClick={() => downloadFile(filename, content)}
                        className="flex items-center px-2 py-1 text-blue-600 hover:bg-blue-50 rounded text-sm"
                      >
                        <Download size={14} className="mr-1" />
                        Download
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* Instructions */}
              <div className="bg-gray-50 p-4 rounded-lg">
                <h4 className="font-semibold mb-2">Setup Instructions</h4>
                <ol className="text-sm text-gray-700 space-y-1">
                  <li>1. Create a new folder called "document-processing-center"</li>
                  <li>2. Place all downloaded files in this folder</li>
                  <li>3. Create a "src" folder and move the src files into it</li>
                  <li>4. Create a "src/components" folder for component files</li>
                  <li>5. Run <code className="bg-gray-200 px-1 rounded">npm install</code> to install dependencies</li>
                  <li>6. Run <code className="bg-gray-200 px-1 rounded">npm run dev</code> to start the development server</li>
                </ol>
              </div>
            </div>

            {/* Footer */}
            <div className="bg-gray-50 p-4 rounded-b-lg flex justify-between items-center">
              <div className="text-sm text-gray-600">
                {downloadedFiles.size > 0 && (
                  <span>{downloadedFiles.size} of {Object.keys(projectFiles).length} files downloaded</span>
                )}
              </div>
              <button
                onClick={onClose}
                className="px-4 py-2 bg-gray-200 text-gray-800 rounded-md hover:bg-gray-300"
              >
                Close
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default DownloadProjectModal;