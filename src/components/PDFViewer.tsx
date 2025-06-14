import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FileText, Download, Printer, Share2, RotateCw, ChevronLeft, ChevronRight, ZoomIn, ZoomOut, X, Maximize2, ArrowLeft, ArrowRight } from 'lucide-react';
import AdvancedPDFViewer from './AdvancedPDFViewer';

interface PDFViewerProps {
  isVisible: boolean;
  onClose?: () => void;
}

const PDFViewer: React.FC<PDFViewerProps> = ({ isVisible, onClose }) => {
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages] = useState(15);
  const [zoomLevel, setZoomLevel] = useState(100);
  const [isFullscreenModal, setIsFullscreenModal] = useState(false);
  const [isAdvancedViewOpen, setIsAdvancedViewOpen] = useState(false);
  const [rotation, setRotation] = useState(0);
  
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

  const handleRotate = () => {
    setRotation((prev) => (prev + 90) % 360);
  };
  
  const toggleFullscreenModal = () => {
    setIsFullscreenModal(!isFullscreenModal);
  };
  
  const handleAdvancedView = () => {
    setIsAdvancedViewOpen(true);
  };

  const handleCloseAdvancedView = () => {
    setIsAdvancedViewOpen(false);
  };
  
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowRight') {
      handleNextPage();
    } else if (e.key === 'ArrowLeft') {
      handlePrevPage();
    } else if (e.key === '+') {
      handleZoomIn();
    } else if (e.key === '-') {
      handleZoomOut();
    } else if (e.key === 'Escape' && isFullscreenModal) {
      toggleFullscreenModal();
    }
  };

  return (
    <>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ 
          opacity: isVisible ? 1 : 0,
          height: isVisible ? 'auto' : 0
        }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="border rounded-lg bg-white shadow-md overflow-hidden"
        style={{ display: isVisible ? 'block' : 'none' }}
        tabIndex={0}
        onKeyDown={handleKeyDown}
      >
        {/* PDF Viewer header */}
        <div className="bg-gray-100 border-b p-3 flex items-center justify-between">
          <div className="flex items-center">
            <FileText className="text-red-500 mr-2" size={20} />
            <h3 className="font-semibold text-gray-800">Operative_Report.pdf</h3>
          </div>
          <div className="flex gap-2">
            <button 
              className="p-1 rounded hover:bg-gray-200" 
              onClick={handleAdvancedView}
              title="Open Advanced View"
            >
              <Maximize2 size={16} className="text-gray-600" />
            </button>
            <button 
              className="p-1 rounded hover:bg-gray-200" 
              title="Download PDF"
            >
              <Download size={16} className="text-gray-600" />
            </button>
            <button 
              className="p-1 rounded hover:bg-gray-200" 
              title="Print"
            >
              <Printer size={16} className="text-gray-600" />
            </button>
            <button 
              className="p-1 rounded hover:bg-gray-200" 
              title="Share"
            >
              <Share2 size={16} className="text-gray-600" />
            </button>
            <button 
              className="p-1 rounded hover:bg-gray-200" 
              title="Rotate"
              onClick={handleRotate}
            >
              <RotateCw size={16} className="text-gray-600" />
            </button>
          </div>
        </div>
        
        {/* PDF Navigation */}
        <div className="bg-gray-200 px-4 py-1 flex items-center justify-between">
          <div className="flex items-center">
            <button
              onClick={handlePrevPage}
              disabled={currentPage === 1}
              className={`p-1 rounded ${currentPage === 1 ? 'text-gray-400' : 'text-gray-700 hover:bg-gray-300'}`}
            >
              <ArrowLeft size={16} />
            </button>
            <span className="mx-2 text-sm">
              Page <strong>{currentPage}</strong> of {totalPages}
            </span>
            <button
              onClick={handleNextPage}
              disabled={currentPage === totalPages}
              className={`p-1 rounded ${currentPage === totalPages ? 'text-gray-400' : 'text-gray-700 hover:bg-gray-300'}`}
            >
              <ArrowRight size={16} />
            </button>
          </div>
          <div className="flex items-center">
            <button
              onClick={handleZoomOut}
              disabled={zoomLevel <= 50}
              className={`p-1 rounded ${zoomLevel <= 50 ? 'text-gray-400' : 'text-gray-700 hover:bg-gray-300'}`}
            >
              <ZoomOut size={16} />
            </button>
            <span className="mx-2 text-sm">{zoomLevel}%</span>
            <button
              onClick={handleZoomIn}
              disabled={zoomLevel >= 200}
              className={`p-1 rounded ${zoomLevel >= 200 ? 'text-gray-400' : 'text-gray-700 hover:bg-gray-300'}`}
            >
              <ZoomIn size={16} />
            </button>
          </div>
        </div>
        
        {/* PDF Content - Mockup */}
        <div className="p-6 max-h-96 overflow-auto bg-gray-50">
          <div 
            className="bg-white shadow-sm p-6 min-h-64 mx-auto max-w-[600px]"
            style={{ 
              transform: `rotate(${rotation}deg)`,
              transformOrigin: 'center center',
              transition: 'transform 0.3s ease'
            }}
          >
            {/* PDF Content Header */}
            <div className="text-center mb-6 border-b pb-4">
              <h1 className="text-lg font-bold text-gray-800">OPERATIVE REPORT</h1>
              <p className="text-sm text-gray-600">Pacific Medical Center</p>
              <p className="text-sm text-gray-600">Page {currentPage} of {totalPages}</p>
              <p className="text-sm text-gray-600">Date: 04/13/2025</p>
            </div>
            
            {/* Patient Info */}
            <div className="mb-6">
              <div className="grid grid-cols-2 gap-3 text-sm">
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
            </div>
            
            {/* Main content - changes based on current page */}
            {currentPage === 1 && (
              <div className="space-y-4 text-sm">
                <p className="font-semibold">PROCEDURE PERFORMED:</p>
                <p>Arthroscopic repair of right shoulder labral tear</p>
                
                <p className="font-semibold">SURGEON:</p>
                <p>Dr. James Wilson, MD</p>
                
                <p className="font-semibold">ANESTHESIA:</p>
                <p>General</p>
                
                <p className="font-semibold">INDICATION:</p>
                <p>50-year-old male with persistent right shoulder pain following a motor vehicle accident. MRI showed evidence of labral tear.</p>
                
                <div>
                  <p className="font-semibold">OPERATIVE FINDINGS:</p>
                  <p>1. Type II superior labral tear extending from 10 o'clock to 2 o'clock position</p>
                  <p>2. Mild synovitis of the glenohumeral joint</p>
                  <p>3. Intact rotator cuff tendons</p>
                  <p>4. No evidence of significant degenerative changes</p>
                </div>
              </div>
            )}
            
            {currentPage === 2 && (
              <div className="space-y-4 text-sm">
                <p className="font-semibold">OPERATIVE PROCEDURE:</p>
                <p>The patient was brought to the operating room and placed in the beach chair position after induction of general anesthesia. The right shoulder was prepped and draped in the standard sterile fashion.</p>
                <p className="mt-2">Standard posterior, anterior, and anterosuperior lateral portals were established. Diagnostic arthroscopy confirmed the preoperative diagnosis of a Type II SLAP lesion.</p>
                <p className="mt-2">The labral tissue was debrided back to stable tissue using a shaver and radiofrequency device. Two suture anchors were placed at the 11 o'clock and 1 o'clock positions.</p>
                <p className="mt-2">Sutures were passed through the labrum and tied, reattaching the labrum to the glenoid rim with excellent stability.</p>
              </div>
            )}
            
            {currentPage === 3 && (
              <div className="space-y-4 text-sm">
                <p className="font-semibold">COMPLICATIONS:</p>
                <p>None</p>
                
                <p className="font-semibold">ESTIMATED BLOOD LOSS:</p>
                <p>Minimal</p>
                
                <p className="font-semibold">DISPOSITION:</p>
                <p>The patient tolerated the procedure well and was transferred to the recovery room in stable condition.</p>
                
                <p className="font-semibold">POSTOPERATIVE PLAN:</p>
                <ol className="list-decimal ml-5 space-y-1">
                  <li>The patient will remain in a shoulder immobilizer for 2 weeks.</li>
                  <li>Gentle passive range of motion exercises will begin at 2 weeks postoperatively.</li>
                  <li>Active range of motion will begin at 4 weeks.</li>
                  <li>Strengthening exercises will begin at 8 weeks.</li>
                  <li>Follow-up appointment scheduled for 2 weeks postoperatively.</li>
                </ol>
                
                <div className="mt-8 pt-4 border-t">
                  <p className="font-semibold">Electronically signed by:</p>
                  <p>James Wilson, MD</p>
                  <p className="text-xs text-gray-600">Signed on: 04/13/2025 16:45 EST</p>
                </div>
              </div>
            )}
            
            {/* For pages 4-15, show generic content */}
            {currentPage > 3 && (
              <div className="space-y-4 text-sm">
                <h3 className="font-medium text-base">Additional Documentation - Page {currentPage}</h3>
                <div className="mt-2">
                  <div className="h-4 w-full bg-gray-200 rounded mb-2"></div>
                  <div className="h-4 w-5/6 bg-gray-200 rounded mb-2"></div>
                  <div className="h-4 w-full bg-gray-200 rounded mb-2"></div>
                  <div className="h-4 w-4/5 bg-gray-200 rounded mb-2"></div>
                  <div className="h-4 w-full bg-gray-200 rounded mb-2"></div>
                </div>
                
                <div className="mt-4">
                  <h4 className="font-medium mb-2">Section {currentPage - 3}</h4>
                  <div className="h-20 w-full border border-gray-300 rounded-lg flex items-center justify-center bg-gray-50 text-gray-400">
                    [Chart/Table Data]
                  </div>
                </div>
                
                <div className="mt-4">
                  <div className="h-4 w-full bg-gray-200 rounded mb-2"></div>
                  <div className="h-4 w-3/4 bg-gray-200 rounded mb-2"></div>
                  <div className="h-4 w-full bg-gray-200 rounded mb-2"></div>
                </div>
              </div>
            )}
            
            {/* Document footer */}
            <div className="mt-8 pt-2 border-t text-xs text-gray-500 flex justify-between">
              <div>Doc ID: PMC-OR-25041301</div>
              <div>Page {currentPage} of {totalPages}</div>
            </div>
          </div>
        </div>
      </motion.div>
      
      {/* Advanced PDF Viewer Modal */}
      <AnimatePresence>
        {isAdvancedViewOpen && (
          <AdvancedPDFViewer 
            isVisible={isAdvancedViewOpen} 
            onClose={handleCloseAdvancedView} 
          />
        )}
      </AnimatePresence>
      
      {/* Fullscreen PDF Modal */}
      <AnimatePresence>
        {isFullscreenModal && (
          <motion.div 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }} 
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black bg-opacity-75 flex items-center justify-center"
          >
            <motion.div 
              initial={{ scale: 0.9 }} 
              animate={{ scale: 1 }} 
              exit={{ scale: 0.9 }}
              className="bg-white rounded-lg shadow-xl w-11/12 h-5/6 flex flex-col overflow-hidden"
            >
              {/* Modal header */}
              <div className="bg-gray-100 px-4 py-3 flex items-center justify-between border-b">
                <div className="flex items-center">
                  <FileText className="text-red-500 mr-2" size={20} />
                  <h3 className="font-semibold">Operative_Report.pdf</h3>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="text-sm text-gray-600">
                    Page {currentPage} of {totalPages}
                  </span>
                  <button 
                    onClick={handlePrevPage} 
                    disabled={currentPage === 1}
                    className={`p-1 rounded ${currentPage === 1 ? 'text-gray-400' : 'text-gray-700 hover:bg-gray-200'}`}
                  >
                    <ChevronLeft size={18} />
                  </button>
                  <button 
                    onClick={handleNextPage} 
                    disabled={currentPage === totalPages}
                    className={`p-1 rounded ${currentPage === totalPages ? 'text-gray-400' : 'text-gray-700 hover:bg-gray-200'}`}
                  >
                    <ChevronRight size={18} />
                  </button>
                  <div className="h-6 border-l mx-2"></div>
                  <button 
                    onClick={handleZoomOut} 
                    disabled={zoomLevel <= 50}
                    className={`p-1 rounded ${zoomLevel <= 50 ? 'text-gray-400' : 'text-gray-700 hover:bg-gray-200'}`}
                  >
                    <ZoomOut size={18} />
                  </button>
                  <span className="text-sm text-gray-600">{zoomLevel}%</span>
                  <button 
                    onClick={handleZoomIn} 
                    disabled={zoomLevel >= 200}
                    className={`p-1 rounded ${zoomLevel >= 200 ? 'text-gray-400' : 'text-gray-700 hover:bg-gray-200'}`}
                  >
                    <ZoomIn size={18} />
                  </button>
                  <div className="h-6 border-l mx-2"></div>
                  <button 
                    onClick={toggleFullscreenModal}
                    className="p-1 rounded hover:bg-gray-200 text-gray-700"
                  >
                    <X size={18} />
                  </button>
                </div>
              </div>
              
              {/* PDF content - same as in the regular view but bigger */}
              <div className="flex-1 overflow-auto bg-gray-800 p-4 flex items-center justify-center">
                <div 
                  className="bg-white shadow-xl mx-auto transition-all duration-200"
                  style={{ 
                    width: `${zoomLevel}%`, 
                    maxWidth: '1200px',
                    minWidth: '320px',
                    transformOrigin: 'center',
                    padding: '2rem',
                    transform: `rotate(${rotation}deg)`,
                    transition: 'transform 0.3s ease'
                  }}
                >
                  {/* Content similar to non-fullscreen version but can be more detailed */}
                  {/* Copy the content from the regular view but potentially with more details */}
                  {/* PDF Content Header */}
                  <div className="text-center mb-6 border-b pb-4">
                    <h1 className="text-xl font-bold text-gray-800">OPERATIVE REPORT</h1>
                    <p className="text-gray-600">Pacific Medical Center</p>
                    <p className="text-gray-600">Page {currentPage} of {totalPages}</p>
                    <p className="text-gray-600">Date: 04/13/2025</p>
                  </div>
                  
                  {/* The rest of the content varies based on current page - similar to above */}
                  {/* This would be identical to the page-specific content above */}
                  {currentPage === 1 && (
                    <div className="space-y-4">
                      {/* Same content as page 1 above */}
                      <p className="font-semibold">PROCEDURE PERFORMED:</p>
                      <p>Arthroscopic repair of right shoulder labral tear</p>
                      
                      <p className="font-semibold">SURGEON:</p>
                      <p>Dr. James Wilson, MD</p>
                      
                      <p className="font-semibold">ANESTHESIA:</p>
                      <p>General</p>
                      
                      <p className="font-semibold">INDICATION:</p>
                      <p>50-year-old male with persistent right shoulder pain following a motor vehicle accident. MRI showed evidence of labral tear.</p>
                      
                      <div>
                        <p className="font-semibold">OPERATIVE FINDINGS:</p>
                        <p>1. Type II superior labral tear extending from 10 o'clock to 2 o'clock position</p>
                        <p>2. Mild synovitis of the glenohumeral joint</p>
                        <p>3. Intact rotator cuff tendons</p>
                        <p>4. No evidence of significant degenerative changes</p>
                      </div>
                    </div>
                  )}
                  
                  {currentPage === 2 && (
                    <div className="space-y-4">
                      {/* Same content as page 2 above */}
                      <p className="font-semibold">OPERATIVE PROCEDURE:</p>
                      <p>The patient was brought to the operating room and placed in the beach chair position after induction of general anesthesia. The right shoulder was prepped and draped in the standard sterile fashion.</p>
                      <p className="mt-2">Standard posterior, anterior, and anterosuperior lateral portals were established. Diagnostic arthroscopy confirmed the preoperative diagnosis of a Type II SLAP lesion.</p>
                      <p className="mt-2">The labral tissue was debrided back to stable tissue using a shaver and radiofrequency device. Two suture anchors were placed at the 11 o'clock and 1 o'clock positions.</p>
                      <p className="mt-2">Sutures were passed through the labrum and tied, reattaching the labrum to the glenoid rim with excellent stability.</p>
                    </div>
                  )}
                  
                  {/* And so on for all pages */}
                </div>
              </div>
              
              {/* Modal footer */}
              <div className="bg-gray-100 px-4 py-2 border-t flex justify-between items-center">
                <div className="flex gap-2">
                  <button className="px-3 py-1 bg-gray-200 hover:bg-gray-300 rounded text-sm flex items-center">
                    <Download size={14} className="mr-1" />
                    Save
                  </button>
                  <button className="px-3 py-1 bg-gray-200 hover:bg-gray-300 rounded text-sm flex items-center">
                    <Printer size={14} className="mr-1" />
                    Print
                  </button>
                </div>
                <div className="text-sm text-gray-600">
                  Document ID: EMC-OR-20250413-1234
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default PDFViewer;