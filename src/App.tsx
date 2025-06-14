import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, ScanText, Brain, Play, RefreshCcw, Users, FileText } from 'lucide-react';
import AnimatedProcess from './components/AnimatedProcess';
import DocumentViewer from './components/DocumentViewer';
import EmailInbox from './components/EmailInbox';
import EmailDetail from './components/EmailDetail';
import PDFViewer from './components/PDFViewer';
import SupervisorHierarchy from './components/SupervisorHierarchy';
import ExaminersWorkspace from './components/ExaminersWorkspace';
import IMEWorkspace from './components/IMEWorkspace';

function App() {
  const [stage, setStage] = useState('initial'); // initial, inbox, email, processing, complete, supervisors, examiners, ime
  const [animationStarted, setAnimationStarted] = useState(false);
  const [animationComplete, setAnimationComplete] = useState(false);
  
  const documentData = {
    title: "Operative Report",
    date: "4/13/2025",
    provider: "Medical Provider",
    confidence: 86.8,
    action: "Route to Claims Examiner",
    priority: "high",
    claim: "Auto Accident Claim #123"
  };

  const handleStartDemo = () => {
    setStage('inbox');
  };

  const handleEmailSelect = () => {
    setStage('email');
  };

  const handleStartProcessing = () => {
    setStage('processing');
    setAnimationStarted(true);
  };

  const handleAnimationComplete = () => {
    setStage('complete');
    setAnimationComplete(true);
  };

  const resetDemo = () => {
    setStage('initial');
    setAnimationStarted(false);
    setAnimationComplete(false);
  };

  const showSupervisorHierarchy = () => {
    setStage('supervisors');
  };
  
  const showExaminersWorkspace = () => {
    setStage('examiners');
  };
  
  const showIMEWorkspace = () => {
    setStage('ime');
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <div className="max-w-7xl mx-auto p-4 md:p-6">
        {/* Header */}
        <div className="flex items-center mb-6">
          <div className="mr-2 text-blue-500">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
              <polyline points="14 2 14 8 20 8" />
              <line x1="16" y1="13" x2="8" y2="13" />
              <line x1="16" y1="17" x2="8" y2="17" />
              <polyline points="10 9 9 9 8 9" />
            </svg>
          </div>
          <h1 className="text-2xl font-bold">Document Processing Center</h1>
          
          <div className="ml-auto flex gap-2">
            {/* IME View Button */}
            <button
              onClick={showIMEWorkspace}
              className={`flex items-center px-3 py-1 rounded-md text-sm shadow-sm transition duration-200 ${
                stage === 'ime' 
                  ? 'bg-purple-600 text-white'
                  : 'bg-purple-50 text-purple-700 hover:bg-purple-100 border border-purple-200'
              }`}
            >
              <FileText size={14} className="mr-1" />
              IME View
            </button>
            
            {/* Examiner View Button */}
            <button
              onClick={showExaminersWorkspace}
              className={`flex items-center px-3 py-1 rounded-md text-sm shadow-sm transition duration-200 ${
                stage === 'examiners' 
                  ? 'bg-green-600 text-white'
                  : 'bg-green-50 text-green-700 hover:bg-green-100 border border-green-200'
              }`}
            >
              <Users size={14} className="mr-1" />
              Examiner View
            </button>
            
            {/* Supervisor View Button */}
            <button
              onClick={showSupervisorHierarchy}
              className={`flex items-center px-3 py-1 rounded-md text-sm shadow-sm transition duration-200 ${
                stage === 'supervisors' 
                  ? 'bg-blue-600 text-white'
                  : 'bg-blue-50 text-blue-700 hover:bg-blue-100 border border-blue-200'
              }`}
            >
              <Users size={14} className="mr-1" />
              Supervisor View
            </button>
            
            {/* Reset button (only show when demo has started) */}
            {stage !== 'initial' && (
              <button
                onClick={resetDemo}
                className="flex items-center bg-gray-200 hover:bg-gray-300 text-gray-700 px-3 py-1 rounded-md text-sm shadow-sm transition duration-200"
              >
                <RefreshCcw size={14} className="mr-1" />
                Reset Demo
              </button>
            )}
          </div>
        </div>
        
        {/* IME Workspace View */}
        {stage === 'ime' && <IMEWorkspace />}
        
        {/* Examiner Workspace View */}
        {stage === 'examiners' && <ExaminersWorkspace />}
        
        {/* Supervisor Hierarchy View */}
        {stage === 'supervisors' && <SupervisorHierarchy />}
        
        {/* Feature overview */}
        {stage === 'initial' && (
          <div className="bg-white p-6 rounded-lg shadow-md mb-6">
            <div className="grid grid-cols-3 gap-8 mb-6">
              <div className="flex flex-col items-center">
                <div className="w-16 h-16 bg-blue-100 rounded-lg flex items-center justify-center mb-2">
                  <Mail className="text-blue-500" size={30} />
                </div>
                <span className="text-center font-medium text-gray-700">Email Integration</span>
              </div>
              
              <div className="flex flex-col items-center">
                <div className="w-16 h-16 bg-green-100 rounded-lg flex items-center justify-center mb-2">
                  <ScanText className="text-green-500" size={30} />
                </div>
                <span className="text-center font-medium text-gray-700">Document Scanner</span>
              </div>
              
              <div className="flex flex-col items-center">
                <div className="w-16 h-16 bg-purple-100 rounded-lg flex items-center justify-center mb-2">
                  <Brain className="text-purple-500" size={30} />
                </div>
                <span className="text-center font-medium text-gray-700">ArcuityVizion AI</span>
              </div>
            </div>
            
            {/* Start demo button */}
            <div className="flex justify-center">
              <button
                onClick={handleStartDemo}
                className="flex items-center bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-md shadow-sm transition duration-200"
              >
                <Play size={18} className="mr-2" />
                Start Analysis
              </button>
            </div>
          </div>
        )}
        
        {/* Email Inbox */}
        <EmailInbox
          isVisible={stage === 'inbox'}
          onEmailSelect={handleEmailSelect}
        />
        
        {/* Email Detail View */}
        {stage === 'email' && (
          <div className="my-4">
            <EmailDetail isVisible={true} />
            
            <div className="mt-4 flex justify-center">
              <button
                onClick={handleStartProcessing}
                className="flex items-center bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-md shadow-sm transition duration-200"
              >
                <Brain size={18} className="mr-2" />
                Process Document
              </button>
            </div>
          </div>
        )}
        
        {/* Process Animation */}
        {stage === 'processing' && (
          <div className="bg-white rounded-lg shadow-md p-4 my-4">
            <div className="text-center mb-4">
              <h2 className="text-lg font-semibold text-gray-800">Document Processing Workflow</h2>
              <p className="text-sm text-gray-600">Converting email and attachment to structured data</p>
            </div>
            <div className="border-2 border-dashed border-gray-200 rounded-lg p-4">
              <AnimatedProcess
                onComplete={handleAnimationComplete}
                onReset={resetDemo}
              />
            </div>
          </div>
        )}
        
        {/* Completed View - Split Layout */}
        {stage === 'complete' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 my-4">
            <div>
              <h3 className="text-lg font-semibold mb-2">Original Email</h3>
              <EmailDetail isVisible={true} />
            </div>
            
            <div>
              <h3 className="text-lg font-semibold mb-2">Attached Document</h3>
              <PDFViewer isVisible={true} />
            </div>
          </div>
        )}
        
        {/* Document viewer with editable fields */}
        <DocumentViewer 
          isVisible={stage === 'complete'}
          documentData={documentData}
        />
        
        {/* Additional document - simplified */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ 
            opacity: stage === 'complete' ? 1 : 0,
            y: stage === 'complete' ? 0 : 20 
          }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          {stage === 'complete' && (
            <div className="border rounded-lg p-4 bg-white shadow-md mt-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <svg className="text-green-500 mr-2" width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    <path d="M7.5 12L10.5 15L16.5 9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                  <h3 className="text-lg font-semibold">RFA <span className="text-gray-500 font-normal">4/13/2025</span></h3>
                </div>
                <div className="flex space-x-2">
                  <button className="text-xs bg-blue-50 text-blue-600 px-2 py-1 rounded border border-blue-200">View</button>
                  <button className="text-xs bg-gray-50 text-gray-600 px-2 py-1 rounded border border-gray-200">Process</button>
                </div>
              </div>
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
}

export default App;