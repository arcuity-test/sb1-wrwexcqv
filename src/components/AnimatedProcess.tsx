import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Mail, FileText, Brain, ArrowRight, Download, Paperclip } from 'lucide-react';

interface AnimatedProcessProps {
  onComplete: () => void;
  onReset: () => void;
}

const AnimatedProcess: React.FC<AnimatedProcessProps> = ({ onComplete, onReset }) => {
  const [stage, setStage] = useState(0);
  
  // Stages:
  // 0: Initial
  // 1: Email arrives
  // 2: Email opens
  // 3: PDF attachment
  // 4: Email converted to PDF
  // 5: PDFs combined
  // 6: Sending to inference
  // 7: Analysis complete

  useEffect(() => {
    if (stage < 7) {
      const timer = setTimeout(() => {
        setStage(stage + 1);
      }, 1800); // Change stage every 1.8 seconds
      
      return () => clearTimeout(timer);
    } else {
      // Animation complete
      setTimeout(() => {
        onComplete();
      }, 1000);
    }
  }, [stage, onComplete]);

  return (
    <div className="w-full flex items-center justify-center p-4 relative h-80">
      {/* Email */}
      <motion.div 
        initial={{ x: -300, opacity: 0 }}
        animate={{ 
          x: stage >= 1 ? (stage >= 2 ? -120 : 0) : -300,
          opacity: stage >= 1 ? 1 : 0,
          scale: stage >= 2 ? 0.8 : 1
        }}
        transition={{ duration: 0.5 }}
        className="absolute bg-white p-3 rounded-lg shadow-lg border-2 border-blue-300 z-10"
      >
        <div className="flex items-center">
          <Mail className="text-blue-500 mr-2" size={24} />
          <div>
            <p className="font-semibold">Operative Report - John Doe</p>
            <p className="text-xs text-gray-500">From: provider@medical.com</p>
          </div>
        </div>
      </motion.div>

      {/* Email opened */}
      <motion.div 
        initial={{ scale: 0, opacity: 0 }}
        animate={{ 
          scale: stage >= 2 ? 1 : 0,
          opacity: stage >= 2 ? (stage >= 4 ? 0.4 : 1) : 0,
          y: stage >= 3 ? -40 : 0
        }}
        transition={{ duration: 0.5 }}
        className="absolute bg-white p-3 rounded-lg shadow-lg border-2 border-blue-300 w-64 z-20"
      >
        <div className="text-xs">
          <div className="font-semibold mb-1">Operative Report - John Doe</div>
          <div className="text-gray-600 mb-2">From: Medical Provider</div>
          <p className="text-gray-700 mb-2">Please find attached the operative report for patient John Doe related to claim #123...</p>
          <div className="flex items-center text-blue-600">
            <Paperclip size={12} className="mr-1" />
            <span>Operative_Report.pdf</span>
          </div>
        </div>
      </motion.div>

      {/* PDF Attachment */}
      <motion.div 
        initial={{ scale: 0, opacity: 0 }}
        animate={{ 
          scale: stage >= 3 ? 1 : 0,
          opacity: stage >= 3 ? 1 : 0,
          x: stage >= 3 ? (stage >= 5 ? 100 : 0) : 0,
          y: stage >= 3 ? (stage >= 5 ? 40 : 40) : 0,
          rotate: stage >= 5 ? 0 : 0
        }}
        transition={{ duration: 0.7 }}
        className="absolute bg-white p-2 rounded-lg shadow-lg border-2 border-red-300 z-30"
      >
        <div className="flex items-center">
          <FileText className="text-red-500 mr-1" size={16} />
          <span className="font-semibold text-xs">Operative_Report.pdf</span>
        </div>
      </motion.div>

      {/* Email PDF Conversion */}
      <motion.div 
        initial={{ scale: 0, opacity: 0 }}
        animate={{ 
          scale: stage >= 4 ? 1 : 0,
          opacity: stage >= 4 ? 1 : 0,
          y: stage >= 4 ? (stage >= 5 ? -20 : -20) : 0,
          x: stage >= 4 ? (stage >= 5 ? -100 : 0) : 0,
        }}
        transition={{ duration: 0.7 }}
        className="absolute bg-white p-2 rounded-lg shadow-lg border-2 border-green-300 z-30"
      >
        <div className="flex items-center">
          <FileText className="text-green-500 mr-1" size={16} />
          <span className="font-semibold text-xs">Email_Content.pdf</span>
        </div>
      </motion.div>

      {/* Combined PDF */}
      <motion.div 
        initial={{ scale: 0, opacity: 0 }}
        animate={{ 
          scale: stage >= 5 ? 1 : 0,
          opacity: stage >= 5 ? 1 : 0,
          x: stage >= 6 ? 120 : 0,
          y: stage >= 6 ? -50 : 0
        }}
        transition={{ duration: 0.7 }}
        className="absolute bg-white p-3 rounded-lg shadow-lg border-2 border-purple-300 z-40"
      >
        <div className="flex items-center">
          <FileText className="text-purple-500 mr-2" size={20} />
          <div>
            <span className="font-semibold text-sm">Complete_Document.pdf</span>
            <div className="flex items-center text-xs text-gray-500">
              <Download size={10} className="mr-1" />
              <span>Merged document</span>
            </div>
          </div>
        </div>
      </motion.div>

      {/* AI Processing */}
      <motion.div 
        initial={{ y: 200, opacity: 0 }}
        animate={{ 
          y: stage >= 6 ? 50 : 200,
          opacity: stage >= 6 ? 1 : 0
        }}
        transition={{ duration: 0.7 }}
        className="absolute bg-purple-100 p-4 rounded-lg shadow-lg border-2 border-purple-300 z-50"
      >
        <div className="flex items-center">
          <Brain className="text-purple-500 mr-2" size={24} />
          <div>
            <p className="font-semibold">ArcuityVizion AI</p>
            <div className="mt-1 h-2 w-36 bg-gray-200 rounded-full overflow-hidden">
              <motion.div 
                initial={{ width: 0 }}
                animate={{ width: stage >= 6 ? "100%" : "0%" }}
                transition={{ duration: stage >= 6 ? 1.5 : 0 }}
                className="h-full bg-purple-500"
              />
            </div>
          </div>
        </div>
      </motion.div>

      {/* Analysis Results */}
      <motion.div 
        initial={{ scale: 0, opacity: 0 }}
        animate={{ 
          scale: stage >= 7 ? 1 : 0, 
          opacity: stage >= 7 ? 1 : 0,
          y: stage >= 7 ? 0 : 50
        }}
        transition={{ duration: 0.5, type: "spring" }}
        className="absolute bg-green-100 p-3 rounded-lg shadow-lg border-2 border-green-300 z-60"
      >
        <div className="flex items-center">
          <div className="w-6 h-6 rounded-full bg-green-500 flex items-center justify-center mr-2">
            <Check className="text-white" size={14} />
          </div>
          <div>
            <p className="font-semibold">Analysis Complete</p>
            <p className="text-xs">Confidence: 86.8%</p>
          </div>
        </div>
      </motion.div>

      {/* Connecting arrows */}
      {stage >= 2 && (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: stage >= 3 ? 1 : 0 }}
          className="absolute left-1/3 -translate-x-full translate-y-4"
        >
          <ArrowRight className="text-gray-400" size={20} />
        </motion.div>
      )}

      {stage >= 4 && (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: stage >= 4 ? 1 : 0 }}
          className="absolute"
        >
          <ArrowRight className="text-gray-400" size={20} />
        </motion.div>
      )}

      {stage >= 5 && (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: stage >= 5 ? 1 : 0 }}
          className="absolute right-1/3 translate-x-1/2 -translate-y-12"
        >
          <ArrowRight className="text-gray-400" size={20} />
        </motion.div>
      )}
      
      {/* Stage labels */}
      <div className="absolute bottom-2 left-0 right-0 flex justify-center gap-2">
        {Array(8).fill(0).map((_, i) => (
          <motion.div 
            key={i}
            className={`h-2 w-2 rounded-full ${i <= stage ? 'bg-blue-500' : 'bg-gray-300'}`}
            animate={{ scale: i === stage ? [1, 1.3, 1] : 1 }}
            transition={{ duration: 0.5, repeat: i === stage ? Infinity : 0 }}
          />
        ))}
      </div>
      
      {/* Labels for each stage */}
      <motion.div
        className="absolute top-2 left-0 right-0 text-center text-sm font-medium text-gray-600"
        animate={{ opacity: 1 }}
      >
        {stage === 0 && "Starting process..."}
        {stage === 1 && "Email received"}
        {stage === 2 && "Opening email"}
        {stage === 3 && "Extracting attachment"}
        {stage === 4 && "Converting email to PDF"}
        {stage === 5 && "Combining documents"}
        {stage === 6 && "AI processing"}
        {stage === 7 && "Analysis complete"}
      </motion.div>
    </div>
  );
};

export default AnimatedProcess;

// Helper component for the Check icon
function Check(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      {...props}
      fill="none"
      stroke="currentColor"
      viewBox="0 0 24 24"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M5 13l4 4L19 7"
      />
    </svg>
  );
}