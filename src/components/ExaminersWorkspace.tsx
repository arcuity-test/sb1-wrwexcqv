import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Users, 
  User, 
  Folder, 
  FileText, 
  Clock, 
  Search, 
  Filter, 
  ChevronDown, 
  MessageSquare, 
  Bell,
  Calendar,
  CheckCircle2,
  AlertCircle,
  ListFilter,
  MoreHorizontal,
  ArrowUpRight,
  ArrowDownRight
} from 'lucide-react';

const ExaminersWorkspace: React.FC = () => {
  const [activeTab, setActiveTab] = useState('inbox');
  
  return (
    <div className="bg-white rounded-lg shadow-lg overflow-hidden">
      {/* Header */}
      <div className="bg-green-700 text-white p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center">
            <Users className="mr-2" size={24} />
            <div>
              <h2 className="text-xl font-bold">Examiner Workspace</h2>
              <p className="text-sm text-green-200">Document Review & Claims Processing</p>
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <button className="relative text-green-100 hover:text-white">
              <Bell size={20} />
              <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">
                3
              </span>
            </button>
            <button className="relative text-green-100 hover:text-white">
              <MessageSquare size={20} />
              <span className="absolute -top-1 -right-1 w-4 h-4 bg-blue-500 text-white text-xs rounded-full flex items-center justify-center">
                2
              </span>
            </button>
            <div className="flex items-center">
              <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center text-white font-bold mr-2">
                SJ
              </div>
              <div>
                <p className="text-sm font-medium">Sarah Johnson</p>
                <p className="text-xs text-green-200">Senior Claims Examiner</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Tabs */}
      <div className="flex border-b border-gray-200">
        <button 
          className={`flex-1 py-3 text-sm font-medium ${
            activeTab === 'inbox'
              ? 'text-green-600 border-b-2 border-green-600'
              : 'text-gray-600 hover:text-gray-800'
          }`}
          onClick={() => setActiveTab('inbox')}
        >
          Inbox
        </button>
        <button 
          className={`flex-1 py-3 text-sm font-medium ${
            activeTab === 'inprogress'
              ? 'text-green-600 border-b-2 border-green-600'
              : 'text-gray-600 hover:text-gray-800'
          }`}
          onClick={() => setActiveTab('inprogress')}
        >
          In Progress
        </button>
        <button 
          className={`flex-1 py-3 text-sm font-medium ${
            activeTab === 'completed'
              ? 'text-green-600 border-b-2 border-green-600'
              : 'text-gray-600 hover:text-gray-800'
          }`}
          onClick={() => setActiveTab('completed')}
        >
          Completed
        </button>
        <button 
          className={`flex-1 py-3 text-sm font-medium ${
            activeTab === 'reports'
              ? 'text-green-600 border-b-2 border-green-600'
              : 'text-gray-600 hover:text-gray-800'
          }`}
          onClick={() => setActiveTab('reports')}
        >
          Reports
        </button>
      </div>
      
      {/* Main Content */}
      <div className="p-6">
        {/* Search and Filters Row */}
        <div className="flex justify-between mb-6">
          <div className="flex w-1/2">
            <div className="relative w-full">
              <input 
                type="text"
                placeholder="Search by claim number, patient name, or document type..."
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg text-sm"
              />
              <Search className="absolute left-3 top-2.5 text-gray-400" size={16} />
            </div>
          </div>
          
          <div className="flex space-x-2">
            <div className="relative">
              <button className="px-3 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 flex items-center">
                <Filter size={14} className="mr-1.5" />
                Filters
                <ChevronDown size={14} className="ml-1.5" />
              </button>
              {/* Filter dropdown would go here */}
            </div>
            
            <div className="relative">
              <button className="px-3 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 flex items-center">
                <ListFilter size={14} className="mr-1.5" />
                Sort By
                <ChevronDown size={14} className="ml-1.5" />
              </button>
              {/* Sort dropdown would go here */}
            </div>
            
            <button className="px-3 py-2 bg-green-600 text-white rounded-lg text-sm font-medium">
              New Request
            </button>
          </div>
        </div>
        
        {/* Document Stats */}
        <div className="grid grid-cols-4 gap-4 mb-6">
          <div className="bg-white p-3 rounded-lg shadow-sm border border-gray-200 flex items-center justify-between">
            <div>
              <p className="text-xs text-gray-500">Pending Review</p>
              <p className="text-2xl font-bold text-green-600">24</p>
            </div>
            <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center text-green-600">
              <Folder size={20} />
            </div>
          </div>
          <div className="bg-white p-3 rounded-lg shadow-sm border border-gray-200 flex items-center justify-between">
            <div>
              <p className="text-xs text-gray-500">In Progress</p>
              <p className="text-2xl font-bold text-blue-600">12</p>
            </div>
            <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600">
              <Clock size={20} />
            </div>
          </div>
          <div className="bg-white p-3 rounded-lg shadow-sm border border-gray-200 flex items-center justify-between">
            <div>
              <p className="text-xs text-gray-500">Completed Today</p>
              <p className="text-2xl font-bold text-purple-600">8</p>
            </div>
            <div className="w-10 h-10 rounded-full bg-purple-100 flex items-center justify-center text-purple-600">
              <CheckCircle2 size={20} />
            </div>
          </div>
          <div className="bg-white p-3 rounded-lg shadow-sm border border-gray-200 flex items-center justify-between">
            <div>
              <p className="text-xs text-gray-500">Flagged Items</p>
              <p className="text-2xl font-bold text-red-600">3</p>
            </div>
            <div className="w-10 h-10 rounded-full bg-red-100 flex items-center justify-center text-red-600">
              <AlertCircle size={20} />
            </div>
          </div>
        </div>
        
        {/* Today's Schedule */}
        <div className="mb-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-3">Today's Schedule</h3>
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
            <div className="flex items-center justify-between mb-3">
              <p className="text-sm font-medium text-gray-600">Monday, April 14, 2025</p>
              <div className="flex space-x-2">
                <button className="p-1 rounded hover:bg-gray-100 text-gray-500">
                  <ChevronDown size={16} />
                </button>
              </div>
            </div>
            
            <div className="space-y-3">
              <div className="flex items-start">
                <div className="w-12 text-center">
                  <p className="text-sm font-medium">9:00</p>
                  <p className="text-xs text-gray-500">AM</p>
                </div>
                <div className="ml-3 flex-1 bg-blue-50 border-l-4 border-blue-500 p-2 rounded-r-md">
                  <p className="text-sm font-medium">Team Meeting</p>
                  <p className="text-xs text-gray-600">Weekly Claims Review</p>
                </div>
              </div>
              
              <div className="flex items-start">
                <div className="w-12 text-center">
                  <p className="text-sm font-medium">11:30</p>
                  <p className="text-xs text-gray-500">AM</p>
                </div>
                <div className="ml-3 flex-1 bg-purple-50 border-l-4 border-purple-500 p-2 rounded-r-md">
                  <p className="text-sm font-medium">Medical Review</p>
                  <p className="text-xs text-gray-600">Consult with Dr. Wilson on Case #123</p>
                </div>
              </div>
              
              <div className="flex items-start">
                <div className="w-12 text-center">
                  <p className="text-sm font-medium">2:00</p>
                  <p className="text-xs text-gray-500">PM</p>
                </div>
                <div className="ml-3 flex-1 bg-green-50 border-l-4 border-green-500 p-2 rounded-r-md">
                  <p className="text-sm font-medium">Document Processing</p>
                  <p className="text-xs text-gray-600">Review operative reports backlog</p>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        {/* Document Queue */}
        <div>
          <h3 className="text-lg font-semibold text-gray-800 mb-3">Document Queue</h3>
          
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Document
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Patient
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Claim #
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Received
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Priority
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Status
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                <tr className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="flex-shrink-0 h-8 w-8 bg-red-100 rounded-lg flex items-center justify-center text-red-600">
                        <FileText size={16} />
                      </div>
                      <div className="ml-3">
                        <div className="text-sm font-medium text-gray-900">Operative Report</div>
                        <div className="text-xs text-gray-500">15 pages</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900">John Doe</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900">#123-45678</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    1 hour ago
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full bg-red-100 text-red-800">
                      High
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900 flex items-center">
                      <span className="w-2 h-2 bg-yellow-400 rounded-full mr-2"></span>
                      Pending Review
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    <div className="flex space-x-2">
                      <button className="p-1.5 bg-green-100 rounded text-green-700 hover:bg-green-200">
                        <ArrowUpRight size={14} />
                      </button>
                      <button className="p-1.5 bg-gray-100 rounded text-gray-700 hover:bg-gray-200">
                        <MoreHorizontal size={14} />
                      </button>
                    </div>
                  </td>
                </tr>
                
                <tr className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="flex-shrink-0 h-8 w-8 bg-blue-100 rounded-lg flex items-center justify-center text-blue-600">
                        <FileText size={16} />
                      </div>
                      <div className="ml-3">
                        <div className="text-sm font-medium text-gray-900">MRI Report</div>
                        <div className="text-xs text-gray-500">8 pages</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900">Sarah Johnson</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900">#123-45680</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    3 hours ago
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full bg-yellow-100 text-yellow-800">
                      Medium
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900 flex items-center">
                      <span className="w-2 h-2 bg-blue-400 rounded-full mr-2"></span>
                      In Progress
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    <div className="flex space-x-2">
                      <button className="p-1.5 bg-green-100 rounded text-green-700 hover:bg-green-200">
                        <ArrowUpRight size={14} />
                      </button>
                      <button className="p-1.5 bg-gray-100 rounded text-gray-700 hover:bg-gray-200">
                        <MoreHorizontal size={14} />
                      </button>
                    </div>
                  </td>
                </tr>
                
                <tr className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="flex-shrink-0 h-8 w-8 bg-green-100 rounded-lg flex items-center justify-center text-green-600">
                        <FileText size={16} />
                      </div>
                      <div className="ml-3">
                        <div className="text-sm font-medium text-gray-900">Evaluation Report</div>
                        <div className="text-xs text-gray-500">12 pages</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900">Michael Chen</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900">#123-45682</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    5 hours ago
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full bg-green-100 text-green-800">
                      Low
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900 flex items-center">
                      <span className="w-2 h-2 bg-yellow-400 rounded-full mr-2"></span>
                      Pending Review
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    <div className="flex space-x-2">
                      <button className="p-1.5 bg-green-100 rounded text-green-700 hover:bg-green-200">
                        <ArrowUpRight size={14} />
                      </button>
                      <button className="p-1.5 bg-gray-100 rounded text-gray-700 hover:bg-gray-200">
                        <MoreHorizontal size={14} />
                      </button>
                    </div>
                  </td>
                </tr>
                
                <tr className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="flex-shrink-0 h-8 w-8 bg-purple-100 rounded-lg flex items-center justify-center text-purple-600">
                        <FileText size={16} />
                      </div>
                      <div className="ml-3">
                        <div className="text-sm font-medium text-gray-900">EMG Results</div>
                        <div className="text-xs text-gray-500">5 pages</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900">Robert Williams</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900">#123-45685</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    Yesterday
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full bg-yellow-100 text-yellow-800">
                      Medium
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900 flex items-center">
                      <span className="w-2 h-2 bg-green-400 rounded-full mr-2"></span>
                      Completed
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    <div className="flex space-x-2">
                      <button className="p-1.5 bg-green-100 rounded text-green-700 hover:bg-green-200">
                        <ArrowDownRight size={14} />
                      </button>
                      <button className="p-1.5 bg-gray-100 rounded text-gray-700 hover:bg-gray-200">
                        <MoreHorizontal size={14} />
                      </button>
                    </div>
                  </td>
                </tr>
                
                <tr className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="flex-shrink-0 h-8 w-8 bg-yellow-100 rounded-lg flex items-center justify-center text-yellow-600">
                        <FileText size={16} />
                      </div>
                      <div className="ml-3">
                        <div className="text-sm font-medium text-gray-900">Prescription History</div>
                        <div className="text-xs text-gray-500">3 pages</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900">Elena Rodriguez</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900">#123-45690</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    Yesterday
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full bg-green-100 text-green-800">
                      Low
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900 flex items-center">
                      <span className="w-2 h-2 bg-yellow-400 rounded-full mr-2"></span>
                      Pending Review
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    <div className="flex space-x-2">
                      <button className="p-1.5 bg-green-100 rounded text-green-700 hover:bg-green-200">
                        <ArrowUpRight size={14} />
                      </button>
                      <button className="p-1.5 bg-gray-100 rounded text-gray-700 hover:bg-gray-200">
                        <MoreHorizontal size={14} />
                      </button>
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ExaminersWorkspace;