import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  FileText, 
  ChevronLeft, 
  ChevronRight, 
  ZoomIn, 
  ZoomOut, 
  X, 
  Download, 
  Printer, 
  Edit3, 
  Save, 
  RotateCw, 
  Maximize2, 
  Minimize2,
  Trash2,
  Upload,
  Clock,
  CheckSquare,
  ChevronDown,
  Flag,
  FileType
} from 'lucide-react';
import DatePicker from 'react-datepicker';
import "react-datepicker/dist/react-datepicker.css";

interface AdvancedPDFViewerProps {
  isVisible: boolean;
  onClose: () => void;
}

const AdvancedPDFViewer: React.FC<AdvancedPDFViewerProps> = ({ isVisible, onClose }) => {
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages] = useState(15);
  const [zoomLevel, setZoomLevel] = useState(100);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [annotations, setAnnotations] = useState<{ page: number; text: string; x: number; y: number }[]>([]);
  const [workOrder, setWorkOrder] = useState("A034650");
  const [sequenceCode, setSequenceCode] = useState("004");
  const [recordType, setRecordType] = useState("Medical (MED)");
  const [responseType, setResponseType] = useState("Record");
  const [environment, setEnvironment] = useState("Prod");
  const [code, setCode] = useState("X4F");
  const [pagesToDelete, setPagesToDelete] = useState("");
  const [payeeWorkOrder, setPayeeWorkOrder] = useState("A034650");
  const [payeeSequenceCode, setPayeeSequenceCode] = useState("004");
  const [selectedFolderId, setSelectedFolderId] = useState("1001");
  const [showFolderIdDropdown, setShowFolderIdDropdown] = useState(false);
  const [folderName, setFolderName] = useState("Medical");
  const [showFolderNameDropdown, setShowFolderNameDropdown] = useState(false);
  const [documentTypeId, setDocumentTypeId] = useState("768");
  const [showDocumentTypeIdDropdown, setShowDocumentTypeIdDropdown] = useState(false);
  const [documentTypeName, setDocumentTypeName] = useState("Authorization");
  const [showDocumentTypeNameDropdown, setShowDocumentTypeNameDropdown] = useState(false);
  
  // Options for folder_id dropdown
  const folderIdOptions = [
    { id: "1001", name: "Medical Records" },
    { id: "1002", name: "Claims Documentation" },
    { id: "1003", name: "Billing Information" },
    { id: "1004", name: "Patient History" },
    { id: "1005", name: "Insurance Documents" },
    { id: "1006", name: "Legal Documents" },
    { id: "1007", name: "Treatment Plans" },
    { id: "1008", name: "Surgical Reports" },
    { id: "1009", name: "Laboratory Results" },
    { id: "1010", name: "Prescription Records" }
  ];
  
  // Options for folder_name dropdown
  const folderNameOptions = [
    "Bills",
    "Correspondence",
    "Garbage",
    "Investigation",
    "Legal",
    "Managed Care/UR",
    "Medical",
    "Requested Records",
    "WCC Packet"
  ];
  
  // Options for document_type_id dropdown
  const documentTypeIdOptions = [
    "768",
    "924",
    "25",
    "757",
    "775",
    "763",
    "774",
    "26",
    "755"
  ];

  // Options for document_type_name dropdown
  const documentTypeNameOptions = [
    "Back file Scan-Bills",
    "Back file Scan-Liens",
    "Bill - CLM",
    "Check",
    "Conversion Bill",
    "Conversion EOR",
    "Conversion Medical Bill",
    "EOR - CLM",
    "Funds Management Request",
    "Liab-Copy Bills",
    "Liab-Expert Bills",
    "Liability-Bills",
    "Liability-Copy Bills",
    "Liability-Expert Bills",
    "Liability-Legal Bills",
    "Liability-Report Bills"
  ];
  
  const handleZoomIn = () => {
    setZoomLevel(prev => Math.min(prev + 25, 200));
  };
  
  const handleZoomOut = () => {
    setZoomLevel(prev => Math.max(prev - 25, 50));
  };
  
  const handlePrevPage = () => {
    setCurrentPage(prev => Math.max(prev - 1, 1));
  };
  
  const handleNextPage = () => {
    setCurrentPage(prev => Math.min(prev + 1, totalPages));
  };
  
  const toggleFullscreen = () => {
    setIsFullscreen(!isFullscreen);
  };
  
  const toggleEditMode = () => {
    setIsEditing(!isEditing);
  };
  
  const handleAddAnnotation = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isEditing) return;
    
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    
    const text = prompt('Enter annotation text:');
    if (text) {
      setAnnotations([...annotations, { page: currentPage, text, x, y }]);
    }
  };

  const handleSaveDetails = () => {
    alert('Document details saved successfully!');
  };

  const handleDeletePages = () => {
    if (pagesToDelete.trim() === '') {
      alert('Please enter page ranges to delete');
      return;
    }
    alert(`Pages ${pagesToDelete} marked for deletion`);
  };

  const handleFolderIdSelect = (id: string) => {
    setSelectedFolderId(id);
    // Find and set the corresponding folder name
    const folder = folderIdOptions.find(folder => folder.id === id);
    if (folder) {
      setFolderName(folder.name);
    }
    setShowFolderIdDropdown(false);
  };

  const handleFolderNameSelect = (name: string) => {
    setFolderName(name);
    setShowFolderNameDropdown(false);
  };

  const handleFolderNameClick = () => {
    setShowFolderNameDropdown(!showFolderNameDropdown);
  };

  const handleDocumentTypeIdSelect = (id: string) => {
    setDocumentTypeId(id);
    setShowDocumentTypeIdDropdown(false);
  };

  const handleDocumentTypeIdClick = () => {
    setShowDocumentTypeIdDropdown(!showDocumentTypeIdDropdown);
  };

  const handleDocumentTypeNameSelect = (name: string) => {
    setDocumentTypeName(name);
    setShowDocumentTypeNameDropdown(false);
  };

  const handleDocumentTypeNameClick = () => {
    setShowDocumentTypeNameDropdown(!showDocumentTypeNameDropdown);
  };

  const handleSaveAndSubmit = () => {
    alert('Details saved and submitted to upload tool');
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }} 
      animate={{ opacity: 1 }} 
      exit={{ opacity: 0 }}
      className={`fixed inset-0 z-50 bg-black bg-opacity-80 flex items-center justify-center ${isVisible ? '' : 'hidden'}`}
    >
      <motion.div 
        initial={{ scale: 0.9 }} 
        animate={{ scale: 1 }} 
        exit={{ scale: 0.9 }}
        className={`bg-white flex flex-col overflow-hidden ${
          isFullscreen ? 'w-screen h-screen rounded-none' : 'w-11/12 h-5/6 max-w-7xl rounded-lg shadow-xl'
        }`}
      >
        {/* Header with user info and sign out */}
        <div className="bg-white border-b px-4 py-2 flex items-center justify-between">
          <div className="flex items-center">
            <img 
              src="https://via.placeholder.com/30x30/4F46E5/FFFFFF?text=A" 
              alt="Arcuity Logo" 
              className="h-6 mr-2"
            />
            <span className="text-blue-700 font-medium">ARCUITY</span>
          </div>
          <div className="flex items-center">
            <span className="text-sm text-gray-600 mr-2">Joe Salvati</span>
            <button className="bg-blue-50 text-blue-600 border border-blue-200 text-xs font-medium px-2 py-1 rounded hover:bg-blue-100">
              Sign Out
            </button>
          </div>
        </div>

        {/* Main content area */}
        <div className="flex flex-1 overflow-hidden">
          {/* Left side - PDF Viewer */}
          <div className="w-[55%] flex flex-col border-r">
            {/* PDF Toolbar */}
            <div className="flex items-center bg-gray-800 text-white px-2 py-1 border-b border-gray-700">
              <button className="p-1 rounded hover:bg-gray-700">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M3 7H21" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                  <path d="M6 12H18" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                  <path d="M10 17H14" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                </svg>
              </button>
              <div className="border-r border-gray-600 h-5 mx-1"></div>
              <button className="p-1 rounded hover:bg-gray-700">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <rect x="4" y="4" width="16" height="16" rx="2" stroke="currentColor" strokeWidth="2"/>
                  <path d="M9 9H15" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                  <path d="M9 12H15" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                  <path d="M9 15H12" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                </svg>
              </button>
              <div className="border-r border-gray-600 h-5 mx-1"></div>
              <button className="p-1 rounded hover:bg-gray-700">
                <ZoomOut size={20} />
              </button>
              <span className="mx-2 text-xs">
                <span className="font-medium">{zoomLevel}%</span>
              </span>
              <button className="p-1 rounded hover:bg-gray-700">
                <ZoomIn size={20} />
              </button>
              <div className="border-r border-gray-600 h-5 mx-1"></div>
              <button className="p-1 rounded hover:bg-gray-700">
                <RotateCw size={20} />
              </button>
              <div className="border-r border-gray-600 h-5 mx-1"></div>
              <div className="flex items-center ml-auto">
                <button 
                  onClick={handlePrevPage} 
                  disabled={currentPage === 1}
                  className={`p-1 rounded ${currentPage === 1 ? 'text-gray-500' : 'hover:bg-gray-700'}`}
                >
                  <ChevronLeft size={20} />
                </button>
                <div className="flex items-center mx-1">
                  <input 
                    type="text" 
                    value={currentPage}
                    onChange={(e) => {
                      const value = parseInt(e.target.value);
                      if (!isNaN(value) && value >= 1 && value <= totalPages) {
                        setCurrentPage(value);
                      }
                    }}
                    className="w-8 bg-gray-700 text-white text-center rounded px-1 py-0.5 text-xs"
                  />
                  <span className="mx-1 text-xs">of {totalPages}</span>
                </div>
                <button 
                  onClick={handleNextPage} 
                  disabled={currentPage === totalPages}
                  className={`p-1 rounded ${currentPage === totalPages ? 'text-gray-500' : 'hover:bg-gray-700'}`}
                >
                  <ChevronRight size={20} />
                </button>
                <div className="border-r border-gray-600 h-5 mx-1"></div>
                <button className="p-1 rounded hover:bg-gray-700">
                  <Printer size={20} />
                </button>
                <button className="p-1 rounded hover:bg-gray-700">
                  <Download size={20} />
                </button>
                <div className="border-r border-gray-600 h-5 mx-1"></div>
                <button onClick={onClose} className="p-1 rounded hover:bg-gray-700">
                  <X size={20} />
                </button>
              </div>
            </div>

            {/* PDF Content */}
            <div className="flex-1 overflow-auto bg-gray-800">
              <div 
                className="bg-white mx-auto p-8 shadow-md"
                style={{ 
                  width: `${zoomLevel}%`, 
                  maxWidth: '100%',
                  minWidth: '50%',
                  margin: '20px auto',
                  transformOrigin: 'top center'
                }}
                onClick={handleAddAnnotation}
              >
                {currentPage === 3 ? (
                  // Medical form with denial letter
                  <div className="relative">
                    {/* Form Header */}
                    <div className="text-center mb-4">
                      <div className="flex items-center justify-center mb-2">
                        <img 
                          src="https://images.unsplash.com/photo-1624727828489-a1e03b79bba8?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=128&h=128" 
                          alt="Medical Center Logo" 
                          className="h-16 w-16 mr-3"
                        />
                        <div>
                          <h1 className="text-xl font-bold text-gray-800">EISENHOWER MEDICAL CENTER</h1>
                          <p className="text-gray-600 text-sm">39000 Bob Hope Drive, Rancho Mirage, CA 92270</p>
                        </div>
                      </div>
                    </div>
                    
                    {/* Form Fields */}
                    <div className="mb-6">
                      <div className="grid grid-cols-2 gap-4 mb-4">
                        <div className="flex">
                          <p className="font-medium w-32">Date:</p>
                          <p className="border-b border-gray-400 flex-1">4/8/25</p>
                        </div>
                        <div></div>
                        <div className="flex">
                          <p className="font-medium w-32">Requestor's Name:</p>
                          <p className="border-b border-gray-400 flex-1">Arcuity</p>
                        </div>
                        <div></div>
                        <div className="flex">
                          <p className="font-medium w-32">Requestor's Address:</p>
                          <div className="border-b border-gray-400 flex-1">
                            <p>2255 Business Way</p>
                            <p>Riverside, CA 92501</p>
                          </div>
                        </div>
                        <div></div>
                        <div className="flex col-span-2">
                          <p className="font-medium w-32">Patient Name:</p>
                          <p className="border-b border-gray-400 flex-1">William Nhoc Chuong</p>
                        </div>
                      </div>
                      
                      <div className="mb-6">
                        <p className="font-medium mb-2">Attention Requestor,</p>
                        <p className="mb-2 text-sm">We have received your request for copies of medical records on the above referenced patient. We are unable to complete processing of your request for the following reason(s):</p>
                      </div>
                      
                      <div className="mb-6 text-sm">
                        <p className="mb-2">1. In order to release medical information, the patient must specifically authorize the release or the requester must obtain a court order that meets the requirements of the records requested.</p>
                        
                        <p className="mb-2">2. Please fill out the authorization fully and check mark these three boxes:</p>
                        <div className="flex ml-4 mt-2 space-x-8">
                          <div className="flex items-center">
                            <div className="w-4 h-4 border border-gray-400 mr-2"></div>
                            <span>HIV test results</span>
                          </div>
                          <div className="flex items-center">
                            <div className="w-4 h-4 border border-gray-400 mr-2"></div>
                            <span>Behavioral health information</span>
                          </div>
                          <div className="flex items-center">
                            <div className="w-4 h-4 border border-gray-400 mr-2"></div>
                            <span>Drug/Alcohol information</span>
                          </div>
                        </div>
                      </div>
                      
                      <div className="mb-8 text-sm">
                        <p className="mb-4">If appropriate, please re-submit your request to:</p>
                        <div className="ml-4">
                          <p>Eisenhower Medical Center</p>
                          <p>39000 Bob Hope Drive</p>
                          <p>Rancho Mirage, CA 92270</p>
                          <p>Fax: 760-773-2020</p>
                        </div>
                        
                        <div className="mt-6">
                          <p>Thank you,</p>
                          <p>Release of Information Services</p>
                          <p>Eisenhower Medical Center</p>
                        </div>
                      </div>
                    </div>
                    
                    {/* Footer */}
                    <div className="absolute bottom-4 w-full text-center text-xs text-gray-400">
                      <p>60D36C345E4190483285, CHUONG, 3</p>
                    </div>
                    
                    {/* Page number */}
                    <div className="absolute bottom-4 left-4 right-4 flex justify-between text-xs text-gray-400">
                      <div>To:</div>
                      <div>Page 3 of 15</div>
                      <div>2025-04-11 09:14:51 EDT</div>
                      <div>18568747481</div>
                      <div>From: Production Primary</div>
                    </div>
                    
                    {/* Display annotations for this page */}
                    {annotations
                      .filter(annotation => annotation.page === currentPage)
                      .map((annotation, index) => (
                        <div 
                          key={index}
                          className="absolute bg-yellow-100 border border-yellow-300 p-1 rounded shadow-sm text-xs max-w-xs"
                          style={{ 
                            left: `${annotation.x}%`, 
                            top: `${annotation.y}%`,
                            transform: 'translate(-50%, -50%)'
                          }}
                        >
                          {annotation.text}
                        </div>
                      ))}
                  </div>
                ) : (
                  // Generic page layout for other pages
                  <div className="relative">
                    <div className="mb-4 border-b pb-2">
                      <h2 className="text-lg font-bold text-gray-800">AUTHORIZATION FOR RELEASE OF PROTECTED HEALTH INFORMATION</h2>
                      <p className="text-sm text-gray-600">Patient: William Nhoc Chuong - Page {currentPage} of 15</p>
                    </div>
                    
                    <div className="space-y-4 text-sm">
                      {currentPage === 2 && (
                        <>
                          <div className="border rounded-md p-4 bg-gray-50">
                            <h3 className="font-bold mb-2 text-base">SECTION I: Patient Information</h3>
                            <div className="grid grid-cols-2 gap-3">
                              <div>
                                <p className="font-medium">Patient Name:</p>
                                <p>William Nhoc Chuong</p>
                              </div>
                              <div>
                                <p className="font-medium">Date of Birth:</p>
                                <p>05/12/1978</p>
                              </div>
                              <div>
                                <p className="font-medium">Medical Record Number:</p>
                                <p>60D36C345E</p>
                              </div>
                              <div>
                                <p className="font-medium">Phone Number:</p>
                                <p>(555) 123-4567</p>
                              </div>
                              <div className="col-span-2">
                                <p className="font-medium">Address:</p>
                                <p>1234 Palm Springs Drive, Palm Desert, CA 92260</p>
                              </div>
                            </div>
                          </div>
                          
                          <div className="border rounded-md p-4 bg-gray-50">
                            <h3 className="font-bold mb-2 text-base">SECTION II: Information to be Released</h3>
                            <div className="space-y-2">
                              <p className="font-medium">I authorize Eisenhower Medical Center to release the following information:</p>
                              
                              <div className="grid grid-cols-2 gap-2 ml-4 mt-2">
                                <div className="flex items-center">
                                  <div className="w-4 h-4 border border-gray-400 flex items-center justify-center mr-2">
                                    <div className="w-2 h-2 bg-black"></div>
                                  </div>
                                  <span>Complete Medical Record</span>
                                </div>
                                <div className="flex items-center">
                                  <div className="w-4 h-4 border border-gray-400 mr-2"></div>
                                  <span>Discharge Summary</span>
                                </div>
                                <div className="flex items-center">
                                  <div className="w-4 h-4 border border-gray-400 mr-2"></div>
                                  <span>History & Physical</span>
                                </div>
                                <div className="flex items-center">
                                  <div className="w-4 h-4 border border-gray-400 mr-2"></div>
                                  <span>Consultation Reports</span>
                                </div>
                                <div className="flex items-center">
                                  <div className="w-4 h-4 border border-gray-400 mr-2"></div>
                                  <span>Operative Reports</span>
                                </div>
                                <div className="flex items-center">
                                  <div className="w-4 h-4 border border-gray-400 mr-2"></div>
                                  <span>Laboratory Results</span>
                                </div>
                              </div>
                            </div>
                          </div>
                        </>
                      )}
                      
                      {currentPage > 3 && (
                        <>
                          <div className="border rounded-md p-4 bg-gray-50">
                            <h3 className="font-bold mb-2 text-base">SECTION {currentPage - 1}: Additional Documentation</h3>
                            <div className="space-y-2">
                              <div className="h-4 w-full bg-gray-200 rounded"></div>
                              <div className="h-4 w-5/6 bg-gray-200 rounded"></div>
                              <div className="h-4 w-full bg-gray-200 rounded"></div>
                              <div className="h-4 w-3/4 bg-gray-200 rounded"></div>
                            </div>
                          </div>
                          
                          <div className="border rounded-md p-4 bg-gray-50">
                            <h3 className="font-bold mb-2 text-base">Notes</h3>
                            <div className="space-y-2">
                              <div className="h-4 w-full bg-gray-200 rounded"></div>
                              <div className="h-4 w-5/6 bg-gray-200 rounded"></div>
                              <div className="h-4 w-full bg-gray-200 rounded"></div>
                            </div>
                          </div>
                          
                          <div className="border rounded-md p-4 bg-gray-50">
                            <h3 className="font-bold mb-2 text-base">Supporting Documentation</h3>
                            <div className="space-y-2">
                              <div className="h-4 w-full bg-gray-200 rounded"></div>
                              <div className="h-4 w-4/5 bg-gray-200 rounded"></div>
                            </div>
                          </div>
                        </>
                      )}
                    </div>
                    
                    {/* Display annotations for this page */}
                    {annotations
                      .filter(annotation => annotation.page === currentPage)
                      .map((annotation, index) => (
                        <div 
                          key={index}
                          className="absolute bg-yellow-100 border border-yellow-300 p-1 rounded shadow-sm text-xs max-w-xs"
                          style={{ 
                            left: `${annotation.x}%`, 
                            top: `${annotation.y}%`,
                            transform: 'translate(-50%, -50%)'
                          }}
                        >
                          {annotation.text}
                        </div>
                      ))}
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Right side - Order Details */}
          <div className="w-[45%] flex flex-col overflow-auto bg-white">
            <div className="p-4">
              <h2 className="text-xl font-bold mb-4">Order Details</h2>
              
              {/* Order Details Form */}
              <div className="grid grid-cols-2 gap-4 mb-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Work Order:</label>
                  <input
                    type="text"
                    value={workOrder}
                    onChange={(e) => setWorkOrder(e.target.value)}
                    className="w-full border rounded p-1.5 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Sequence Code:</label>
                  <input
                    type="text"
                    value={sequenceCode}
                    onChange={(e) => setSequenceCode(e.target.value)}
                    className="w-full border rounded p-1.5 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Record Type:</label>
                  <input
                    type="text"
                    value={recordType}
                    onChange={(e) => setRecordType(e.target.value)}
                    className="w-full border rounded p-1.5 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Response Type:</label>
                  <input
                    type="text"
                    value={responseType}
                    onChange={(e) => setResponseType(e.target.value)}
                    className="w-full border rounded p-1.5 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Environment:</label>
                  <input
                    type="text"
                    value={environment}
                    onChange={(e) => setEnvironment(e.target.value)}
                    className="w-full border rounded p-1.5 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Code:</label>
                  <input
                    type="text"
                    value={code}
                    onChange={(e) => setCode(e.target.value)}
                    className="w-full border rounded p-1.5 text-sm"
                  />
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-2 mb-6">
                <button 
                  onClick={handleSaveDetails}
                  className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-1.5 rounded text-sm flex items-center"
                >
                  <Save size={14} className="mr-1" />
                  Save Details
                </button>
                <button 
                  onClick={handleSaveAndSubmit}
                  className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-1.5 rounded text-sm flex items-center"
                >
                  <Upload size={14} className="mr-1" />
                  Save Details and Submit to Upload Tool
                </button>
              </div>

              {/* Pages to Delete */}
              <div className="mb-6">
                <h3 className="text-lg font-medium mb-2">Pages to Delete:</h3>
                <div className="mb-2">
                  <input
                    type="text"
                    value={pagesToDelete}
                    onChange={(e) => setPagesToDelete(e.target.value)}
                    placeholder="Enter page ranges or individual pages (e.g., 1-19, 45, 99-101)"
                    className="w-full border rounded p-1.5 text-sm"
                  />
                </div>
                <button 
                  onClick={handleDeletePages}
                  className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded text-sm flex items-center"
                >
                  <Trash2 size={14} className="mr-1" />
                  Delete Pages
                </button>
              </div>

              {/* Claimant Details - Changed from Payee Details */}
              <div className="pt-4 border-t">
                <h3 className="text-lg font-medium mb-4">Claimant Details</h3>
                <div className="grid grid-cols-2 gap-4 mb-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Work Order:</label>
                    <input
                      type="text"
                      value={payeeWorkOrder}
                      onChange={(e) => setPayeeWorkOrder(e.target.value)}
                      className="w-full border rounded p-1.5 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Sequence Code:</label>
                    <input
                      type="text"
                      value={payeeSequenceCode}
                      onChange={(e) => setPayeeSequenceCode(e.target.value)}
                      className="w-full border rounded p-1.5 text-sm"
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-4 mb-6">
                  {/* folder_id dropdown selector */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">folder_id:</label>
                    <div className="relative">
                      <div 
                        className="w-full border rounded p-2 flex justify-between items-center cursor-pointer hover:bg-gray-50"
                        onClick={() => setShowFolderIdDropdown(!showFolderIdDropdown)}
                      >
                        <div className="flex items-center">
                          <Clock size={14} className="mr-2 text-blue-500" />
                          <span>{selectedFolderId}</span>
                        </div>
                        <ChevronDown size={16} className="text-gray-500" />
                      </div>
                      
                      {showFolderIdDropdown && (
                        <div className="absolute z-10 w-full mt-1 bg-white border rounded-md shadow-lg max-h-60 overflow-auto">
                          {folderIdOptions.map((folder) => (
                            <div
                              key={folder.id}
                              className="p-2 hover:bg-blue-50 cursor-pointer flex items-center"
                              onClick={() => handleFolderIdSelect(folder.id)}
                            >
                              <span className="font-medium">{folder.id}</span>
                              <span className="ml-2 text-gray-600 text-sm">- {folder.name}</span>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                  
                  {/* folder_name dropdown */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">folder_name:</label>
                    <div className="relative">
                      <div 
                        className="w-full border rounded p-2 flex justify-between items-center cursor-pointer hover:bg-gray-50"
                        onClick={handleFolderNameClick}
                      >
                        <div className="flex items-center">
                          <CheckSquare size={14} className="mr-2 text-blue-500" />
                          <span>{folderName}</span>
                        </div>
                        <ChevronDown size={16} className="text-gray-500" />
                      </div>
                      
                      {showFolderNameDropdown && (
                        <div className="absolute z-10 w-full mt-1 bg-white border rounded-md shadow-lg max-h-60 overflow-auto">
                          {folderNameOptions.map((name, index) => (
                            <div
                              key={index}
                              className={`p-2 cursor-pointer flex items-center ${name === folderName ? 'bg-yellow-300' : 'hover:bg-blue-50'}`}
                              onClick={() => handleFolderNameSelect(name)}
                            >
                              <span>{name}</span>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                  
                  {/* document_type_id dropdown */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">document_type_id:</label>
                    <div className="relative">
                      <div 
                        className="w-full border rounded p-2 flex justify-between items-center cursor-pointer hover:bg-gray-50"
                        onClick={handleDocumentTypeIdClick}
                      >
                        <div className="flex items-center">
                          <Flag size={14} className="mr-2 text-blue-500" />
                          <span>{documentTypeId}</span>
                        </div>
                        <ChevronDown size={16} className="text-gray-500" />
                      </div>
                      
                      {showDocumentTypeIdDropdown && (
                        <div className="absolute z-10 w-full mt-1 bg-white border rounded-md shadow-lg max-h-60 overflow-auto">
                          {documentTypeIdOptions.map((id, index) => (
                            <div
                              key={index}
                              className={`p-2 cursor-pointer flex items-center ${id === documentTypeId ? 'bg-yellow-300' : 'hover:bg-blue-50'}`}
                              onClick={() => handleDocumentTypeIdSelect(id)}
                            >
                              <span>{id}</span>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                  
                  {/* document_type_name dropdown */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">document_type_name:</label>
                    <div className="relative">
                      <div 
                        className="w-full border rounded p-2 flex justify-between items-center cursor-pointer hover:bg-gray-50"
                        onClick={handleDocumentTypeNameClick}
                      >
                        <div className="flex items-center">
                          <FileType size={14} className="mr-2 text-blue-500" />
                          <span>{documentTypeName}</span>
                        </div>
                        <ChevronDown size={16} className="text-gray-500" />
                      </div>
                      
                      {showDocumentTypeNameDropdown && (
                        <div className="absolute z-10 w-full mt-1 bg-white border rounded-md shadow-lg max-h-60 overflow-auto">
                          {documentTypeNameOptions.map((name, index) => (
                            <div
                              key={index}
                              className={`p-2 cursor-pointer flex items-center ${name === documentTypeName ? 'bg-yellow-300' : 'hover:bg-blue-50'}`}
                              onClick={() => handleDocumentTypeNameSelect(name)}
                            >
                              <span>{name}</span>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default AdvancedPDFViewer;