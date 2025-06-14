import React from 'react';
import { motion } from 'framer-motion';
import { Mail, FileText, Reply, ReplyAll, Forward, Clock, AlertCircle } from 'lucide-react';

interface EmailDetailProps {
  isVisible: boolean;
}

const EmailDetail: React.FC<EmailDetailProps> = ({ isVisible }) => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ 
        opacity: isVisible ? 1 : 0,
        height: isVisible ? 'auto' : 0
      }}
      transition={{ duration: 0.5 }}
      className="border rounded-lg bg-white shadow-md overflow-hidden"
      style={{ display: isVisible ? 'block' : 'none' }}
    >
      {/* Email header */}
      <div className="bg-gray-100 border-b p-3">
        <h3 className="font-semibold text-lg">Operative Report - John Doe</h3>
        
        <div className="flex mt-2 text-sm">
          <div className="w-8 h-8 rounded-full bg-blue-500 flex items-center justify-center text-white font-semibold mr-2">
            MP
          </div>
          <div className="flex-1">
            <div className="flex items-center justify-between">
              <div>
                <span className="font-medium">Medical Provider</span> 
                <span className="text-gray-500 ml-2">&lt;provider@medical.com&gt;</span>
              </div>
              <div className="text-gray-500 flex items-center">
                <Clock size={12} className="mr-1" />
                10:24 AM (1 hour ago)
              </div>
            </div>
            <div className="text-gray-600 mt-1">
              To: claims@insurance.com
            </div>
          </div>
        </div>
      </div>
      
      {/* Email toolbar */}
      <div className="border-b p-2 flex gap-2">
        <button className="p-1 rounded hover:bg-gray-100 flex items-center text-xs text-gray-600">
          <Reply size={14} className="mr-1" />
          Reply
        </button>
        <button className="p-1 rounded hover:bg-gray-100 flex items-center text-xs text-gray-600">
          <ReplyAll size={14} className="mr-1" />
          Reply All
        </button>
        <button className="p-1 rounded hover:bg-gray-100 flex items-center text-xs text-gray-600">
          <Forward size={14} className="mr-1" />
          Forward
        </button>
        <button className="p-1 rounded hover:bg-gray-100 flex items-center text-xs text-gray-600">
          <AlertCircle size={14} className="mr-1" />
          Mark Important
        </button>
      </div>
      
      {/* Email content */}
      <div className="p-4 text-sm">
        <p>Hello,</p>
        <p className="my-2">Please find attached the operative report for patient John Doe (DOB: 01/15/1975) related to the auto accident claim #123.</p>
        <p className="my-2">The procedure was performed on 04/13/2025 by Dr. James Wilson for a right shoulder labral tear sustained in the motor vehicle accident.</p>
        <p className="my-2">Please process this claim at your earliest convenience.</p>
        <p className="mb-1">Thank you,</p>
        <p>Medical Records Department</p>
        <p>Pacific Medical Center</p>
        <p>555-123-4567</p>
      </div>
      
      {/* Attachment */}
      <div className="p-3 bg-gray-50 border-t">
        <p className="text-sm font-medium mb-2">1 Attachment</p>
        <div className="border rounded p-2 bg-white inline-flex items-center">
          <FileText size={18} className="text-red-500 mr-2" />
          <div>
            <p className="text-sm font-medium">Operative_Report.pdf</p>
            <p className="text-xs text-gray-500">420 KB</p>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default EmailDetail;