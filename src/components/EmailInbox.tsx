import React from 'react';
import { motion } from 'framer-motion';
import { Mail, FileText, Search, Archive, Trash, Star, AlertCircle } from 'lucide-react';

interface EmailInboxProps {
  isVisible: boolean;
  onEmailSelect: () => void;
}

const EmailInbox: React.FC<EmailInboxProps> = ({ isVisible, onEmailSelect }) => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ 
        opacity: isVisible ? 1 : 0,
        height: isVisible ? 'auto' : 0,
      }}
      transition={{ duration: 0.5 }}
      className="border rounded-lg bg-white shadow-md overflow-hidden"
      style={{ display: isVisible ? 'block' : 'none' }}
    >
      {/* Outlook-style header */}
      <div className="bg-blue-600 text-white p-3 flex items-center">
        <Mail className="mr-2" size={20} />
        <h3 className="font-semibold">Medical Provider Inbox</h3>
      </div>
      
      {/* Search bar */}
      <div className="border-b p-2 flex">
        <div className="relative flex-1">
          <input 
            type="text" 
            placeholder="Search emails..." 
            className="w-full pl-8 pr-4 py-1 border rounded-md text-sm"
          />
          <Search size={16} className="absolute left-2 top-1/2 transform -translate-y-1/2 text-gray-400" />
        </div>
      </div>
      
      {/* Toolbar */}
      <div className="border-b p-2 flex gap-2">
        <button className="p-1 rounded hover:bg-gray-100">
          <Archive size={16} className="text-gray-600" />
        </button>
        <button className="p-1 rounded hover:bg-gray-100">
          <Trash size={16} className="text-gray-600" />
        </button>
        <button className="p-1 rounded hover:bg-gray-100">
          <Star size={16} className="text-gray-600" />
        </button>
        <span className="border-r mx-1"></span>
        <button className="p-1 rounded hover:bg-gray-100">
          <AlertCircle size={16} className="text-gray-600" />
        </button>
      </div>
      
      {/* Emails list */}
      <div className="divide-y max-h-64 overflow-auto">
        {/* Unread email - will be animated */}
        <motion.div 
          className="p-3 hover:bg-blue-50 cursor-pointer flex items-start bg-blue-50 border-l-4 border-blue-500"
          whileHover={{ backgroundColor: "#EFF6FF" }}
          onClick={onEmailSelect}
        >
          <div className="mr-3 mt-1">
            <div className="w-3 h-3 rounded-full bg-blue-500"></div>
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex justify-between">
              <p className="font-semibold text-sm truncate">Medical Provider</p>
              <p className="text-xs text-gray-500">10:24 AM</p>
            </div>
            <p className="font-semibold text-sm">Operative Report - John Doe</p>
            <div className="flex items-center mt-1">
              <FileText size={14} className="text-red-500 mr-1" />
              <span className="text-xs text-gray-600">Operative_Report.pdf</span>
            </div>
            <p className="text-xs text-gray-600 mt-1 truncate">Please find attached the operative report for patient John Doe related to the auto accident claim #123...</p>
          </div>
        </motion.div>
        
        {/* Other emails (static) */}
        <div className="p-3 hover:bg-gray-50 cursor-pointer">
          <div className="flex justify-between">
            <p className="text-sm text-gray-800">Insurance Claims Dept</p>
            <p className="text-xs text-gray-500">Yesterday</p>
          </div>
          <p className="text-sm text-gray-600">Claim Update: #456</p>
          <p className="text-xs text-gray-500 truncate">The status of claim #456 has been updated to...</p>
        </div>
        <div className="p-3 hover:bg-gray-50 cursor-pointer">
          <div className="flex justify-between">
            <p className="text-sm text-gray-800">System Notifications</p>
            <p className="text-xs text-gray-500">Apr 10</p>
          </div>
          <p className="text-sm text-gray-600">New Security Update</p>
          <p className="text-xs text-gray-500 truncate">We've updated our security protocols to...</p>
        </div>
        <div className="p-3 hover:bg-gray-50 cursor-pointer">
          <div className="flex justify-between">
            <p className="text-sm text-gray-800">Pacific Medical Center</p>
            <p className="text-xs text-gray-500">Apr 8</p>
          </div>
          <p className="text-sm text-gray-600">Lab Results - Smith, Jane</p>
          <p className="text-xs text-gray-500 truncate">Lab results for patient Jane Smith are attached...</p>
        </div>
      </div>
    </motion.div>
  );
};

export default EmailInbox;