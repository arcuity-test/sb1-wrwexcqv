import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Folder, File, FileCheck, FileX, Printer, CornerRightDown, CornerLeftDown, Zap } from 'lucide-react';

interface DocumentGatheringAnimationProps {
  onComplete: () => void;
  claimNumber: string;
}

const DocumentGatheringAnimation: React.FC<DocumentGatheringAnimationProps> = ({ onComplete, claimNumber }) => {
  const [stage, setStage] = useState(0);
  
  // Animation stages:
  // 0: Robot appears
  // 1: Searching folders
  // 2: Gathering documents
  // 3: Sorting documents
  // 4: Removing duplicates and blanks
  // 5: Counting pages
  // 6: Packaging and forwarding
  // 7: Complete

  useEffect(() => {
    if (stage < 7) {
      const timer = setTimeout(() => {
        setStage(stage + 1);
      }, 1700);
      
      return () => clearTimeout(timer);
    } else {
      setTimeout(() => {
        onComplete();
      }, 1000);
    }
  }, [stage, onComplete]);

  return (
    <div className="w-full h-64 bg-blue-100 bg-opacity-50 rounded-lg border-2 border-blue-200 p-4 relative overflow-hidden">
      {/* Progress bar */}
      <div className="absolute top-2 left-2 right-2">
        <div className="w-full h-2 bg-blue-100 rounded-full overflow-hidden">
          <motion.div 
            className="h-full bg-blue-500"
            initial={{ width: 0 }}
            animate={{ width: `${(stage / 7) * 100}%` }}
            transition={{ duration: 0.5 }}
          />
        </div>
        <div className="text-xs text-blue-700 mt-1 text-center font-medium">
          {stage === 0 && "Initializing document processing..."}
          {stage === 1 && "Searching system for relevant folders..."}
          {stage === 2 && "Gathering medical reports and documentation..."}
          {stage === 3 && "Organizing documents by date and type..."}
          {stage === 4 && "Removing blank and duplicate pages..."}
          {stage === 5 && "Counting pages and validating content..."}
          {stage === 6 && "Preparing and forwarding documents..."}
          {stage === 7 && "Document gathering complete!"}
        </div>
      </div>

      {/* Robot character */}
      <motion.div
        initial={{ y: 40, opacity: 0 }}
        animate={{ 
          y: 0, 
          opacity: 1,
          x: stage > 0 ? (stage < 6 ? (stage * 50) - 50 : 200) : 0
        }}
        transition={{ duration: 0.5 }}
        className="absolute left-10 bottom-16"
      >
        <div className="relative w-12 h-12">
          {/* Robot body */}
          <div className="absolute top-0 left-0 w-12 h-12 bg-purple-500 rounded-lg flex items-center justify-center shadow-md">
            <motion.div
              animate={{ 
                scale: [1, 1.1, 1],
                rotate: stage > 0 ? [0, -5, 5, 0] : 0
              }}
              transition={{ duration: 0.5, repeat: Infinity, repeatType: "loop" }}
            >
              <Zap className="text-white" size={20} />
            </motion.div>
          </div>
          
          {/* Robot eyes */}
          <motion.div 
            className="absolute top-1 left-2 w-2 h-2 bg-blue-300 rounded-full"
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 0.5, repeat: Infinity, repeatType: "loop" }}
          />
          <motion.div 
            className="absolute top-1 right-2 w-2 h-2 bg-blue-300 rounded-full"
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 0.5, repeat: Infinity, repeatType: "loop", delay: 0.25 }}
          />
          
          {/* Activity indicator */}
          <motion.div 
            className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-yellow-400 text-yellow-800 text-xs font-bold px-1 rounded shadow-sm"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
          >
            {stage === 1 && "🔍"}
            {stage === 2 && "📋"}
            {stage === 3 && "🔄"}
            {stage === 4 && "✂️"}
            {stage === 5 && "🔢"}
            {stage === 6 && "📤"}
            {stage === 7 && "✅"}
          </motion.div>
        </div>
      </motion.div>

      {/* Folders and files */}
      <div className="absolute bottom-6 left-0 right-0 flex justify-around">
        {/* Folder 1 */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ 
            opacity: stage >= 1 ? 1 : 0, 
            y: stage >= 1 ? 0 : 20,
            scale: stage === 2 ? 1.1 : 1
          }}
          transition={{ duration: 0.3, delay: 0.1 }}
          className="flex flex-col items-center"
        >
          <Folder className={`${stage >= 2 ? 'text-yellow-500' : 'text-gray-400'}`} size={30} />
          <span className="text-xs text-gray-600 font-medium">Medical</span>
        </motion.div>
        
        {/* Folder 2 */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ 
            opacity: stage >= 1 ? 1 : 0, 
            y: stage >= 1 ? 0 : 20,
            scale: stage === 2 ? 1.1 : 1
          }}
          transition={{ duration: 0.3, delay: 0.2 }}
          className="flex flex-col items-center"
        >
          <Folder className={`${stage >= 2 ? 'text-yellow-500' : 'text-gray-400'}`} size={30} />
          <span className="text-xs text-gray-600 font-medium">Claims</span>
        </motion.div>
        
        {/* Folder 3 */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ 
            opacity: stage >= 1 ? 1 : 0, 
            y: stage >= 1 ? 0 : 20,
            scale: stage === 2 ? 1.1 : 1
          }}
          transition={{ duration: 0.3, delay: 0.3 }}
          className="flex flex-col items-center"
        >
          <Folder className={`${stage >= 2 ? 'text-yellow-500' : 'text-gray-400'}`} size={30} />
          <span className="text-xs text-gray-600 font-medium">Billing</span>
        </motion.div>
        
        {/* Folder 4 */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ 
            opacity: stage >= 1 ? 1 : 0, 
            y: stage >= 1 ? 0 : 20,
            scale: stage === 2 ? 1.1 : 1
          }}
          transition={{ duration: 0.3, delay: 0.4 }}
          className="flex flex-col items-center"
        >
          <Folder className={`${stage >= 2 ? 'text-yellow-500' : 'text-gray-400'}`} size={30} />
          <span className="text-xs text-gray-600 font-medium">Reports</span>
        </motion.div>
      </div>

      {/* Documents getting sorted */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: stage >= 3 ? 1 : 0 }}
        className="absolute top-16 right-10"
      >
        <div className="relative h-20 w-36">
          {/* Document stacks */}
          <motion.div 
            className="absolute top-0 left-0 flex flex-col items-center"
            animate={{ y: stage >= 4 ? -10 : 0 }}
            transition={{ duration: 0.5 }}
          >
            <File className="text-blue-400" size={16} />
            <span className="text-xs text-blue-600 font-medium">Reports</span>
          </motion.div>
          
          <motion.div 
            className="absolute top-0 left-12 flex flex-col items-center"
            animate={{ y: stage >= 4 ? -10 : 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <File className="text-green-400" size={16} />
            <span className="text-xs text-green-600 font-medium">Images</span>
          </motion.div>
          
          <motion.div 
            className="absolute top-10 left-6 flex flex-col items-center"
            animate={{ y: stage >= 4 ? -10 : 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <File className="text-red-400" size={16} />
            <span className="text-xs text-red-600 font-medium">Labs</span>
          </motion.div>

          {/* Duplicate/blank removal */}
          {stage >= 4 && (
            <>
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 5 }}
                transition={{ duration: 0.3 }}
                className="absolute bottom-0 left-0"
              >
                <FileX className="text-red-500" size={16} />
                <motion.div 
                  className="absolute -bottom-2 -right-2 bg-red-100 text-red-800 text-xs rounded-full h-4 w-4 flex items-center justify-center shadow-sm"
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 0.5, repeat: 2 }}
                >
                  -
                </motion.div>
              </motion.div>
            </>
          )}
        </div>
      </motion.div>

      {/* Counting and packaging */}
      {stage >= 5 && (
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="absolute bottom-24 right-10"
        >
          <div className="relative">
            <FileCheck className="text-green-500" size={24} />
            <motion.div 
              className="absolute -top-2 -right-2 bg-blue-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center shadow-sm"
              animate={{ y: [0, -3, 0] }}
              transition={{ duration: 0.5, repeat: 2 }}
            >
              24
            </motion.div>
          </div>
        </motion.div>
      )}

      {/* Forwarding animation */}
      {stage >= 6 && (
        <>
          <motion.div
            initial={{ opacity: 0, x: 0 }}
            animate={{ opacity: 1, x: -40 }}
            transition={{ duration: 1, delay: 0.3 }}
            className="absolute top-14 right-40"
          >
            <CornerLeftDown className="text-blue-500" size={40} strokeWidth={1} />
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, x: 0 }}
            animate={{ opacity: 1, x: 40 }}
            transition={{ duration: 1, delay: 0.3 }}
            className="absolute top-14 right-80"
          >
            <CornerRightDown className="text-purple-500" size={40} strokeWidth={1} />
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.8 }}
            className="absolute bottom-6 right-52"
          >
            <div className="flex flex-col items-center">
              <Printer className="text-blue-600" size={20} />
              <span className="text-xs text-blue-700 font-medium">Examiner</span>
            </div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 1 }}
            className="absolute bottom-6 right-20"
          >
            <div className="flex flex-col items-center">
              <Printer className="text-purple-600" size={20} />
              <span className="text-xs text-purple-700 font-medium">QME</span>
            </div>
          </motion.div>
        </>
      )}

      {/* Claim number tag */}
      <div className="absolute top-2 right-2 bg-blue-200 text-blue-800 rounded px-2 py-0.5 text-xs font-medium">
        Claim #{claimNumber || "123456"}
      </div>
    </div>
  );
};

export default DocumentGatheringAnimation;