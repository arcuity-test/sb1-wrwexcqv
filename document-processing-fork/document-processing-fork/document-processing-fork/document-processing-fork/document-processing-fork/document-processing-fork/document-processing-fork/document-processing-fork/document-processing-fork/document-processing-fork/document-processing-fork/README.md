# Document Processing Center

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

## Project Structure

```
document-processing-center/
├── public/                  # Static assets
├── src/                     # Source code
│   ├── components/          # React components
│   │   ├── AdvancedPDFViewer.tsx            # Interactive PDF viewer
│   │   ├── AnimatedProcess.tsx              # Animation for document processing flow
│   │   ├── DocumentGatheringAnimation.tsx   # Animation for document gathering
│   │   ├── DocumentViewer.tsx               # Main document viewer component
│   │   ├── DownloadModal.tsx                # Modal for downloading documents
│   │   ├── EmailDetail.tsx                  # Email viewing component
│   │   ├── EmailInbox.tsx                   # Email inbox simulation
│   │   ├── ExaminersWorkspace.tsx           # Examiner-specific view
│   │   ├── PDFViewer.tsx                    # Basic PDF viewer
│   │   ├── RecordOrderModal.tsx             # Modal for ordering records
│   │   └── SupervisorHierarchy.tsx          # Supervisor-specific view
│   ├── App.tsx              # Main application component
│   ├── main.tsx             # Application entry point
│   ├── index.css            # Global CSS (includes Tailwind)
│   └── vite-env.d.ts        # TypeScript environment declarations
├── .env                     # Environment variables (SmartyStreets credentials)
├── eslint.config.js         # ESLint configuration
├── index.html               # HTML entry point
├── package.json             # Project dependencies and scripts
├── postcss.config.js        # PostCSS configuration for Tailwind
├── tailwind.config.js       # Tailwind CSS configuration
├── tsconfig.json            # TypeScript configuration
├── tsconfig.app.json        # TypeScript app-specific configuration
├── tsconfig.node.json       # TypeScript Node-specific configuration
└── vite.config.ts           # Vite bundler configuration
```

## Installation

1. Clone the repository
   ```bash
   git clone https://github.com/your-username/document-processing-center.git
   cd document-processing-center
   ```

2. Install dependencies
   ```bash
   npm install
   ```

3. Configure environment variables (create `.env` file if not present)
   ```
   # SmartyStreets Authentication
   VITE_SMARTY_WEBSITE_KEY=your-website-key
   ```

4. Start the development server
   ```bash
   npm run dev
   ```

## Usage

### Document Processing Workflow

1. Click "Start Analysis" to begin the demonstration.
2. Navigate through the inbox to select an email.
3. Click "Process Document" to see the AI-powered document processing animation.
4. Once processing is complete, view the structured data and document classification results.
5. Use the QME Review section to schedule document reviews with medical examiners.

### PDF Viewer

The application includes two PDF viewers:

1. **Basic PDF Viewer**: Displays PDF documents with standard viewing controls.
2. **Advanced PDF Viewer**: Provides enhanced capabilities including:
   - Document annotation
   - Page deletion
   - Document classification
   - Metadata editing
   - Folder/document type assignment

### Address Verification

The application uses SmartyStreets for address validation:

1. Start typing an address in the search field
2. Select from suggested addresses
3. Secondary options are displayed for addresses with multiple units
4. Verified addresses will be added to the facility list

## Development

### Available Scripts

- `npm run dev`: Start the development server
- `npm run build`: Build the application for production
- `npm run lint`: Run ESLint to check code quality
- `npm run preview`: Preview the production build locally

### Code Style

The project uses ESLint and TypeScript for code quality. Ensure all code passes linting before submitting changes:

```bash
npm run lint
```

### Adding New Components

When adding new components, follow these guidelines:

1. Create a new file in the `src/components` directory
2. Use TypeScript for type safety
3. Follow the existing component pattern (props interface, functional component)
4. Use Framer Motion for animations where appropriate
5. Integrate with Tailwind CSS for styling

### SmartyStreets Integration

The application uses SmartyStreets for address validation. To work with this API:

1. Ensure the `VITE_SMARTY_WEBSITE_KEY` is set in your `.env` file
2. The application uses the US Autocomplete Pro API endpoint
3. Refer to `RecordOrderModal.tsx` for implementation examples

## Building for Production

To build the application for production:

```bash
npm run build
```

This will generate optimized assets in the `dist` directory. You can preview the production build locally:

```bash
npm run preview
```

## Security Considerations

### API Keys

- SmartyStreets Website Key is embedded in the client-side code, which is appropriate for client-side address validation
- For server-side validation, use the Auth ID/Token method instead (commented out in the .env file)

### Data Protection

- The application currently does not implement user authentication or data encryption
- Sensitive patient information should be properly encrypted when implementing for production
- Consider implementing JWT tokens for authentication in a production environment

## Browser Compatibility

This application has been tested and optimized for:

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Performance Optimization

- Images and animations are optimized for performance
- Framer Motion is used for efficient animations
- React components are designed to minimize re-renders

## Known Issues and Limitations

1. The application is a demonstration and simulation; it does not connect to a real backend
2. PDF generation is simulated rather than generating actual PDFs
3. Email functionality is simulated rather than connecting to actual email servers

## Future Enhancements

- Backend integration with a document management system
- User authentication and role-based access control
- Real-time notifications for document processing status
- Integration with actual email servers for true email processing
- Electronic signature implementation
- Mobile-responsive design optimizations
- Advanced search functionality for documents
- Document version tracking and history

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Credits

- SmartyStreets for address validation
- Tailwind CSS for styling
- Framer Motion for animations
- Lucide for SVG icons
- React team for the core framework