import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FileText, Calendar, User, AlertTriangle, Check, Clock, Tag, Users, ChevronDown, Search, CheckCircle2, Download } from 'lucide-react';
import DatePicker from 'react-datepicker';
import "react-datepicker/dist/react-datepicker.css";
import DocumentGatheringAnimation from './DocumentGatheringAnimation';
import DownloadModal from './DownloadModal';

interface DocumentViewerProps {
  isVisible: boolean;
  documentData: {
    title: string;
    date: string;
    provider: string;
    confidence: number;
    action: string;
    priority: string;
    claim: string;
  };
}

const DocumentViewer: React.FC<DocumentViewerProps> = ({ isVisible, documentData: initialData }) => {
  const [documentData, setDocumentData] = useState(initialData);
  const [editMode, setEditMode] = useState({
    title: false,
    date: false,
    provider: false,
    priority: false
  });
  
  // Default to showing scheduling panel for demo purposes
  const [assignedExaminer, setAssignedExaminer] = useState<string | null>(null);
  const [showExaminerDropdown, setShowExaminerDropdown] = useState(false);
  const [selectedQME, setSelectedQME] = useState<string | null>(null);
  const [showQMEDropdown, setShowQMEDropdown] = useState(false);
  const [examDate, setExamDate] = useState<Date | null>(null);
  const [claimNumber, setClaimNumber] = useState('');
  const [showCalendar, setShowCalendar] = useState(false);
  const [showSchedulingPanel, setShowSchedulingPanel] = useState(true); // Default to true to show panel
  const [showDocumentGathering, setShowDocumentGathering] = useState(false);
  const [gatheringComplete, setGatheringComplete] = useState(false);
  const [showDownloadModal, setShowDownloadModal] = useState(false);

  const examiners = [
    "Sarah Johnson",
    "Michael Chen",
    "Elena Rodriguez",
    "Robert Williams",
    "James Lee"
  ];

  const qmeReviewers = [
    "Dr. Thomas Anderson - Orthopedics",
    "Dr. Amanda Wilson - Neurology",
    "Dr. David Park - Occupational Medicine",
    "Dr. Maria Sanchez - Pain Management",
    "Dr. Kevin Phillips - Physical Medicine"
  ];

  const handleChange = (field: string, value: string | number) => {
    setDocumentData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const toggleEditMode = (field: keyof typeof editMode) => {
    setEditMode(prev => ({
      ...prev,
      [field]: !prev[field]
    }));
  };

  const handleExaminerSelect = (examiner: string) => {
    setAssignedExaminer(examiner);
    setShowExaminerDropdown(false);
  };

  const handleQMESelect = (qme: string) => {
    setSelectedQME(qme);
    setShowQMEDropdown(false);
  };

  const toggleSchedulingPanel = () => {
    setShowSchedulingPanel(!showSchedulingPanel);
    // Reset the gathering animation if closing panel
    if (showSchedulingPanel) {
      setShowDocumentGathering(false);
      setGatheringComplete(false);
    }
  };

  const handleScheduleReview = () => {
    if (claimNumber.trim() !== '') {
      setShowDocumentGathering(true);
    }
  };

  const handleGatheringComplete = () => {
    setGatheringComplete(true);
  };

  const handleDownloadPDF = () => {
    setShowDownloadModal(true);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ 
        opacity: isVisible ? 1 : 0,
        y: isVisible ? 0 : 20,
        height: isVisible ? 'auto' : 0
      }}
      transition={{ duration: 0.5 }}
      className="border rounded-lg p-4 bg-white shadow-md mt-4"
    >
      {isVisible && (
        <>
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center">
              <Check className="text-green-500 mr-2" size={24} />
              <div className="flex items-center">
                {editMode.title ? (
                  <input
                    type="text"
                    className="border rounded px-2 py-1 text-lg font-semibold w-48"
                    value={documentData.title}
                    onChange={(e) => handleChange('title', e.target.value)}
                    onBlur={() => toggleEditMode('title')}
                    autoFocus
                  />
                ) : (
                  <h3 
                    className="text-lg font-semibold cursor-pointer hover:bg-gray-50 px-2 py-1 rounded border border-dashed border-gray-300"
                    onClick={() => toggleEditMode('title')}
                    title="Click to edit document type"
                  >
                    {documentData.title} <span className="text-xs text-blue-500">(click to edit)</span>
                  </h3>
                )}
                <span className="text-gray-500 font-normal ml-2 flex items-center">
                  <Calendar size={14} className="mr-1" />
                  {editMode.date ? (
                    <input
                      type="text"
                      className="border rounded px-2 py-1 text-sm w-24"
                      value={documentData.date}
                      onChange={(e) => handleChange('date', e.target.value)}
                      onBlur={() => toggleEditMode('date')}
                      autoFocus
                    />
                  ) : (
                    <span 
                      className="cursor-pointer hover:bg-gray-50 px-1 rounded border border-dashed border-gray-300"
                      onClick={() => toggleEditMode('date')}
                      title="Click to edit date"
                    >
                      {documentData.date} <span className="text-xs text-blue-500">(edit)</span>
                    </span>
                  )}
                </span>
              </div>
            </div>
            <div className="flex space-x-2">
              <button 
                className={`text-xs ${showSchedulingPanel ? 'bg-blue-600 text-white' : 'bg-blue-50 text-blue-600'} px-3 py-2 rounded border border-blue-200 hover:bg-blue-700 hover:text-white transition-colors duration-200 font-medium`}
                onClick={toggleSchedulingPanel}
              >
                {showSchedulingPanel ? "Hide QME Panel" : "Schedule QME Review"}
              </button>
              <button className="text-xs bg-gray-50 text-gray-600 px-2 py-1 rounded border border-gray-200 hover:bg-gray-100">
                Route
              </button>
            </div>
          </div>
          
          {/* QME Scheduling Panel - Always visible for demo */}
          <AnimatePresence>
            {showSchedulingPanel && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.3 }}
                className="mb-4 border-2 border-blue-200 rounded-lg p-4 bg-blue-50"
              >
                <h4 className="font-medium text-blue-800 mb-3 text-lg">Schedule QME Document Review</h4>
                
                {showDocumentGathering ? (
                  <div>
                    <DocumentGatheringAnimation 
                      onComplete={handleGatheringComplete}
                      claimNumber={claimNumber || "123456"}
                    />
                    
                    {gatheringComplete && (
                      <div className="mt-4 bg-green-100 p-3 rounded border border-green-200">
                        <div className="flex items-center">
                          <CheckCircle2 className="text-green-600 mr-2" size={18} />
                          <span className="font-medium text-green-800">Document Processing Complete</span>
                        </div>
                        <p className="text-sm text-green-700 mt-1">
                          All documents have been prepared and forwarded to {assignedExaminer || "Sarah Johnson"} and {selectedQME || "Dr. Thomas Anderson"} for the appointment on {examDate ? examDate.toLocaleDateString() : "05/15/2025"}.
                        </p>
                        <div className="mt-2 text-xs text-green-700">
                          <p>• 24 documents processed</p>
                          <p>• 156 pages total</p>
                          <p>• 12 duplicate pages removed</p>
                          <p>• 8 blank pages removed</p>
                        </div>
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {/* Claims Examiner Selection */}
                    <div className="relative">
                      <label className="block text-sm font-medium text-blue-700 mb-1">
                        <Users size={12} className="inline mr-1" />
                        Assign to Claims Examiner
                      </label>
                      <div 
                        className="border-2 bg-white rounded p-2 flex justify-between items-center cursor-pointer hover:border-blue-300"
                        onClick={() => setShowExaminerDropdown(!showExaminerDropdown)}
                      >
                        <span className="text-sm">{assignedExaminer || "Select Claims Examiner"}</span>
                        <ChevronDown size={16} />
                      </div>
                      
                      {showExaminerDropdown && (
                        <div className="absolute z-10 mt-1 w-full bg-white border-2 border-blue-200 rounded-md shadow-lg max-h-48 overflow-auto">
                          {examiners.map((examiner, index) => (
                            <div 
                              key={index}
                              className="p-2 hover:bg-blue-50 cursor-pointer text-sm"
                              onClick={() => handleExaminerSelect(examiner)}
                            >
                              {examiner}
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                    
                    {/* QME Reviewer Selection */}
                    <div className="relative">
                      <label className="block text-sm font-medium text-blue-700 mb-1">
                        <User size={12} className="inline mr-1" />
                        Select QME Reviewer
                      </label>
                      <div 
                        className="border-2 bg-white rounded p-2 flex justify-between items-center cursor-pointer hover:border-blue-300"
                        onClick={() => setShowQMEDropdown(!showQMEDropdown)}
                      >
                        <span className="text-sm truncate">{selectedQME || "Select QME Reviewer"}</span>
                        <ChevronDown size={16} />
                      </div>
                      
                      {showQMEDropdown && (
                        <div className="absolute z-10 mt-1 w-full bg-white border-2 border-blue-200 rounded-md shadow-lg max-h-48 overflow-auto">
                          {qmeReviewers.map((qme, index) => (
                            <div 
                              key={index}
                              className="p-2 hover:bg-blue-50 cursor-pointer text-sm"
                              onClick={() => handleQMESelect(qme)}
                            >
                              {qme}
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                    
                    {/* Date Picker */}
                    <div>
                      <label className="block text-sm font-medium text-blue-700 mb-1">
                        <Calendar size={12} className="inline mr-1" />
                        Exam Date
                      </label>
                      <div className="relative">
                        <DatePicker
                          selected={examDate}
                          onChange={(date) => setExamDate(date)}
                          minDate={new Date()}
                          placeholderText="Select date"
                          className="border-2 bg-white rounded p-2 w-full text-sm cursor-pointer hover:border-blue-300"
                          wrapperClassName="w-full"
                        />
                      </div>
                    </div>
                    
                    {/* Claim Number */}
                    <div>
                      <label className="block text-sm font-medium text-blue-700 mb-1">
                        <Search size={12} className="inline mr-1" />
                        Claim Number to Pull Files
                      </label>
                      <input 
                        type="text" 
                        value={claimNumber}
                        onChange={(e) => setClaimNumber(e.target.value)}
                        placeholder="Enter claim number (e.g. 123456)"
                        className="border-2 bg-white rounded p-2 w-full text-sm hover:border-blue-300"
                      />
                    </div>
                    
                    <div className="col-span-1 md:col-span-2 mt-2 flex justify-center">
                      <button 
                        className="px-4 py-2 rounded text-white text-sm font-medium bg-blue-600 hover:bg-blue-700 transition-colors duration-200 shadow-sm"
                        onClick={handleScheduleReview}
                      >
                        Process and Schedule
                      </button>
                    </div>
                    
                    <div className="col-span-1 md:col-span-2 mt-1 text-center text-xs text-blue-700">
                      Click the button above to start the document gathering process
                    </div>
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
          
          <div className="flex flex-col md:flex-row gap-4">
            {/* Left column - Email data */}
            <div className="md:w-1/2 border rounded p-3 bg-gray-50">
              <div className="flex items-center mb-3">
                <User className="text-blue-500 mr-2" size={16} />
                <div className="flex items-center">
                  <span className="text-gray-700 mr-2">From:</span>
                  {editMode.provider ? (
                    <input
                      type="text"
                      className="border rounded px-2 py-1 text-sm"
                      value={documentData.provider}
                      onChange={(e) => handleChange('provider', e.target.value)}
                      onBlur={() => toggleEditMode('provider')}
                      autoFocus
                    />
                  ) : (
                    <span 
                      className="font-medium cursor-pointer hover:bg-white px-1 rounded border border-dashed border-gray-300"
                      onClick={() => toggleEditMode('provider')}
                      title="Click to edit provider"
                    >
                      {documentData.provider} <span className="text-xs text-blue-500">(edit)</span>
                    </span>
                  )}
                </div>
              </div>
              
              <div className="mb-4">
                <div className="text-sm text-gray-500 mb-1">Email Content Preview:</div>
                <div className="text-sm bg-white border p-2 rounded">
                  <p className="mb-1">Please find attached the operative report for patient John Doe related to the auto accident claim #123.</p>
                  <p className="text-xs text-gray-500">The procedure was performed on 04/13/2025 by Dr. James Wilson...</p>
                </div>
              </div>
              
              <div className="bg-purple-50 p-3 rounded">
                <div className="flex items-center">
                  <div className="w-5 h-5 rounded-full bg-purple-500 flex items-center justify-center mr-2">
                    <span className="text-white text-xs">AI</span>
                  </div>
                  <span className="text-purple-700 font-medium text-sm">ArcuityVizion Classification</span>
                </div>
                <div className="grid grid-cols-2 gap-2 mt-2 text-sm">
                  <div>
                    <div className="flex items-center text-gray-600">
                      <AlertTriangle size={12} className="mr-1" />
                      Confidence:
                    </div>
                    <span className="font-semibold">{documentData.confidence}%</span>
                  </div>
                  <div>
                    <div className="flex items-center text-gray-600">
                      <Clock size={12} className="mr-1" />
                      Action:
                    </div>
                    <span className="font-semibold">{documentData.action}</span>
                  </div>
                  <div>
                    <div className="flex items-center text-gray-600">
                      <Tag size={12} className="mr-1" />
                      Priority:
                    </div>
                    {editMode.priority ? (
                      <select
                        className="border rounded px-1 py-0.5 text-sm"
                        value={documentData.priority}
                        onChange={(e) => handleChange('priority', e.target.value)}
                        onBlur={() => toggleEditMode('priority')}
                        autoFocus
                      >
                        <option value="high">High</option>
                        <option value="medium">Medium</option>
                        <option value="low">Low</option>
                      </select>
                    ) : (
                      <span 
                        className={`px-2 py-0.5 rounded text-white text-xs cursor-pointer ${
                          documentData.priority === 'high' ? 'bg-red-500' : 
                          documentData.priority === 'medium' ? 'bg-yellow-500' : 'bg-green-500'
                        }`}
                        onClick={() => toggleEditMode('priority')}
                        title="Click to change priority"
                      >
                        {documentData.priority}
                      </span>
                    )}
                  </div>
                </div>
              </div>
              
              <div className="mt-3 text-blue-600 text-sm">
                <p>Matched to claim: {documentData.claim}</p>
              </div>
            </div>
            
            {/* Right column - Document preview */}
            <div className="md:w-1/2 border rounded p-3">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center">
                  <FileText className="text-gray-500 mr-2" size={16} />
                  <span className="text-gray-700">Document Preview</span>
                </div>
                <button 
                  onClick={handleDownloadPDF}
                  className="text-xs bg-blue-50 text-blue-600 px-2 py-1 rounded flex items-center space-x-1 border border-blue-200 hover:bg-blue-100 transition-colors"
                >
                  <Download size={12} />
                  <span>Download PDF</span>
                </button>
              </div>
              <div className="h-60 bg-white border border-gray-200 rounded p-3 overflow-auto">
                <div className="text-center mb-3">
                  <h3 className="font-bold text-sm">OPERATIVE REPORT</h3>
                  <p className="text-xs text-gray-600">Pacific Medical Center</p>
                  <p className="text-xs text-gray-600">Date: 04/13/2025</p>
                </div>
                
                <div className="grid grid-cols-2 gap-2 text-xs mb-3">
                  <div>
                    <p className="font-semibold">PATIENT:</p>
                    <p>John Doe</p>
                  </div>
                  <div>
                    <p className="font-semibold">DOB:</p>
                    <p>01/15/1975</p>
                  </div>
                  <div>
                    <p className="font-semibold">MRN:</p>
                    <p>#12345678</p>
                  </div>
                  <div>
                    <p className="font-semibold">DATE OF SERVICE:</p>
                    <p>04/13/2025</p>
                  </div>
                </div>
                
                <div className="text-xs">
                  <p className="font-semibold">PROCEDURE PERFORMED:</p>
                  <p className="mb-2">Arthroscopic repair of right shoulder labral tear</p>
                  
                  <p className="font-semibold">SURGEON:</p>
                  <p className="mb-2">Dr. James Wilson, MD</p>
                  
                  <p className="font-semibold">INDICATION:</p>
                  <p className="mb-2">50-year-old male with persistent right shoulder pain following a motor vehicle accident. MRI showed evidence of labral tear.</p>
                </div>
              </div>
              
              {/* Document actions */}
              <div className="flex mt-2 gap-2 justify-end">
                <button 
                  onClick={handleDownloadPDF}
                  className="text-xs bg-blue-50 text-blue-600 px-2 py-1 rounded border border-blue-200 hover:bg-blue-100 flex items-center"
                >
                  <Download size={12} className="mr-1" />
                  Download PDF
                </button>
                <button className="text-xs bg-gray-50 text-gray-600 px-2 py-1 rounded border border-gray-200 hover:bg-gray-100">
                  Print
                </button>
              </div>
            </div>
          </div>

          {/* Download Modal */}
          <DownloadModal 
            isOpen={showDownloadModal}
            onClose={() => setShowDownloadModal(false)}
            fileName="Operative_Report.pdf"
          />
        </>
      )}
    </motion.div>
  );
};

export default DocumentViewer;