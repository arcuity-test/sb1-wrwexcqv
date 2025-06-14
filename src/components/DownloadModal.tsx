import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Download, Check, FileText, X } from 'lucide-react';
import AdvancedPDFViewer from './AdvancedPDFViewer';

interface DownloadModalProps {
  isOpen: boolean;
  onClose: () => void;
  fileName: string;
}

const DownloadModal: React.FC<DownloadModalProps> = ({ isOpen, onClose, fileName }) => {
  const [downloadProgress, setDownloadProgress] = useState(0);
  const [isDownloaded, setIsDownloaded] = useState(false);
  const [showPDFViewer, setShowPDFViewer] = useState(false);

  useEffect(() => {
    if (isOpen && !isDownloaded) {
      const interval = setInterval(() => {
        setDownloadProgress(prev => {
          if (prev >= 100) {
            clearInterval(interval);
            setTimeout(() => {
              setIsDownloaded(true);
            }, 500);
            return 100;
          }
          return prev + 5;
        });
      }, 100);
      
      return () => clearInterval(interval);
    }
    
    // Reset states when modal is closed
    if (!isOpen) {
      setDownloadProgress(0);
      setIsDownloaded(false);
      setShowPDFViewer(false);
    }
  }, [isOpen, isDownloaded]);

  const handleOpenPDF = () => {
    setShowPDFViewer(true);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
          onClick={() => !showPDFViewer && onClose()}
        >
          {/* Download notification */}
          {!showPDFViewer && (
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white rounded-lg shadow-xl p-6 max-w-md w-full mx-4"
              onClick={e => e.stopPropagation()}
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center">
                  <div className="mr-3 bg-blue-100 p-2 rounded-full">
                    {isDownloaded ? (
                      <Check className="text-blue-600" size={20} />
                    ) : (
                      <Download className="text-blue-600" size={20} />
                    )}
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg">
                      {isDownloaded ? "Download Complete" : "Downloading File..."}
                    </h3>
                    <p className="text-gray-600 text-sm">
                      {fileName}
                    </p>
                  </div>
                </div>
                <button 
                  onClick={onClose}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <X size={18} />
                </button>
              </div>
              
              {!isDownloaded ? (
                <div className="mb-4">
                  <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                    <motion.div 
                      className="h-full bg-blue-500"
                      initial={{ width: 0 }}
                      animate={{ width: `${downloadProgress}%` }}
                      transition={{ duration: 0.2 }}
                    />
                  </div>
                  <div className="flex justify-between mt-1 text-xs text-gray-500">
                    <span>{downloadProgress}% complete</span>
                    <span>{Math.floor(downloadProgress / 100 * 1.2 * 10) / 10} MB / 1.2 MB</span>
                  </div>
                </div>
              ) : (
                <div className="mb-4 text-center">
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                  >
                    <p className="text-gray-600 mb-4">Your file has been downloaded successfully.</p>
                    <button
                      onClick={handleOpenPDF}
                      className="px-4 py-2 bg-blue-600 text-white rounded-md flex items-center justify-center mx-auto hover:bg-blue-700 transition-colors"
                    >
                      <FileText size={16} className="mr-2" />
                      Open PDF
                    </button>
                  </motion.div>
                </div>
              )}
              
              <div className="text-xs text-gray-500 mt-4">
                <p>File saved to: Downloads/Operative_Report.pdf</p>
              </div>
            </motion.div>
          )}
          
          {/* Advanced PDF Viewer */}
          {showPDFViewer && (
            <AdvancedPDFViewer 
              isVisible={showPDFViewer} 
              onClose={() => {
                setShowPDFViewer(false);
                onClose();
              }} 
            />
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default DownloadModal;