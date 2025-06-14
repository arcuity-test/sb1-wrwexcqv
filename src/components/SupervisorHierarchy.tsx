import React from 'react';
import { motion } from 'framer-motion';
import { Users, User, FileText, Clock, CheckCircle, AlertCircle, Mail, Phone, ExternalLink, ChevronDown, BarChart3, Database } from 'lucide-react';

const SupervisorHierarchy: React.FC = () => {
  return (
    <div className="bg-white rounded-lg shadow-lg overflow-hidden">
      {/* Header */}
      <div className="bg-blue-700 text-white p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center">
            <Users className="mr-2" size={24} />
            <div>
              <h2 className="text-xl font-bold">Supervisor Dashboard</h2>
              <p className="text-sm text-blue-200">Claims Processing Hierarchy & Status</p>
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <div className="flex items-center">
              <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center text-white font-bold mr-2">
                TM
              </div>
              <div>
                <p className="text-sm font-medium">Thomas Mitchell</p>
                <p className="text-xs text-blue-200">Senior Claims Supervisor</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Metrics Section */}
      <div className="grid grid-cols-4 gap-4 p-4 bg-blue-50 border-b border-blue-100">
        <div className="bg-white p-3 rounded-lg shadow-sm flex items-center justify-between">
          <div>
            <p className="text-xs text-gray-500">Processing Queue</p>
            <p className="text-2xl font-bold text-blue-700">42</p>
          </div>
          <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600">
            <FileText size={20} />
          </div>
        </div>
        <div className="bg-white p-3 rounded-lg shadow-sm flex items-center justify-between">
          <div>
            <p className="text-xs text-gray-500">Team Members</p>
            <p className="text-2xl font-bold text-green-600">8</p>
          </div>
          <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center text-green-600">
            <Users size={20} />
          </div>
        </div>
        <div className="bg-white p-3 rounded-lg shadow-sm flex items-center justify-between">
          <div>
            <p className="text-xs text-gray-500">Avg. Processing Time</p>
            <p className="text-2xl font-bold text-orange-500">18<span className="text-sm font-normal">min</span></p>
          </div>
          <div className="w-10 h-10 rounded-full bg-orange-100 flex items-center justify-center text-orange-600">
            <Clock size={20} />
          </div>
        </div>
        <div className="bg-white p-3 rounded-lg shadow-sm flex items-center justify-between">
          <div>
            <p className="text-xs text-gray-500">Completion Rate</p>
            <p className="text-2xl font-bold text-purple-600">94<span className="text-sm font-normal">%</span></p>
          </div>
          <div className="w-10 h-10 rounded-full bg-purple-100 flex items-center justify-center text-purple-600">
            <CheckCircle size={20} />
          </div>
        </div>
      </div>
      
      {/* Dashboard Tabs */}
      <div className="flex border-b border-gray-200">
        <button className="flex-1 py-3 text-sm font-medium text-blue-600 border-b-2 border-blue-600">
          Team Overview
        </button>
        <button className="flex-1 py-3 text-sm font-medium text-gray-600 hover:text-gray-800">
          Queue Management
        </button>
        <button className="flex-1 py-3 text-sm font-medium text-gray-600 hover:text-gray-800">
          Performance Metrics
        </button>
        <button className="flex-1 py-3 text-sm font-medium text-gray-600 hover:text-gray-800">
          Document History
        </button>
      </div>
      
      {/* Main Dashboard Content */}
      <div className="p-6">
        <div className="flex justify-between mb-6">
          <h3 className="text-lg font-semibold text-gray-800">Team Performance & Workload</h3>
          <div className="flex items-center space-x-2">
            <select className="border border-gray-300 rounded-md text-sm p-1">
              <option>Today</option>
              <option>This Week</option>
              <option>This Month</option>
              <option>Custom Range</option>
            </select>
            <button className="bg-blue-50 text-blue-700 border border-blue-200 rounded-md text-sm py-1 px-3 flex items-center">
              <BarChart3 size={14} className="mr-1" />
              Reports
            </button>
            <button className="bg-blue-50 text-blue-700 border border-blue-200 rounded-md text-sm py-1 px-3 flex items-center">
              <Database size={14} className="mr-1" />
              Export
            </button>
          </div>
        </div>
        
        {/* Team Members Table */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 mb-6 overflow-hidden">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Team Member
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Role
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Current Workload
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Avg. Processing Time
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
              <tr className="hover:bg-blue-50">
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="flex items-center">
                    <div className="flex-shrink-0 h-10 w-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-700 font-semibold">
                      SJ
                    </div>
                    <div className="ml-4">
                      <div className="text-sm font-medium text-gray-900">Sarah Johnson</div>
                      <div className="text-xs text-gray-500">sarah.j@example.com</div>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className="text-sm text-gray-900">Senior Claims Examiner</span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div>
                    <div className="flex items-center text-sm text-gray-900">
                      <span className="font-medium">12</span>
                      <span className="mx-1 text-gray-500">/</span>
                      <span>15</span>
                      <span className="ml-2">claims</span>
                    </div>
                    <div className="w-36 h-2 bg-gray-200 rounded-full mt-1">
                      <div className="h-2 bg-green-500 rounded-full" style={{ width: '80%' }}></div>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                  15.2 minutes
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className="px-2 py-1 text-xs font-medium rounded-full text-green-800 bg-green-100">
                    Available
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  <div className="flex space-x-2">
                    <button className="text-blue-600 hover:text-blue-800">
                      <Mail size={16} />
                    </button>
                    <button className="text-blue-600 hover:text-blue-800">
                      <Phone size={16} />
                    </button>
                    <button className="text-blue-600 hover:text-blue-800">
                      <ExternalLink size={16} />
                    </button>
                  </div>
                </td>
              </tr>
              
              <tr className="hover:bg-blue-50">
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="flex items-center">
                    <div className="flex-shrink-0 h-10 w-10 rounded-full bg-green-100 flex items-center justify-center text-green-700 font-semibold">
                      MC
                    </div>
                    <div className="ml-4">
                      <div className="text-sm font-medium text-gray-900">Michael Chen</div>
                      <div className="text-xs text-gray-500">michael.c@example.com</div>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className="text-sm text-gray-900">Claims Examiner</span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div>
                    <div className="flex items-center text-sm text-gray-900">
                      <span className="font-medium">7</span>
                      <span className="mx-1 text-gray-500">/</span>
                      <span>12</span>
                      <span className="ml-2">claims</span>
                    </div>
                    <div className="w-36 h-2 bg-gray-200 rounded-full mt-1">
                      <div className="h-2 bg-green-500 rounded-full" style={{ width: '58%' }}></div>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                  16.8 minutes
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className="px-2 py-1 text-xs font-medium rounded-full text-yellow-800 bg-yellow-100">
                    On Call
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  <div className="flex space-x-2">
                    <button className="text-blue-600 hover:text-blue-800">
                      <Mail size={16} />
                    </button>
                    <button className="text-blue-600 hover:text-blue-800">
                      <Phone size={16} />
                    </button>
                    <button className="text-blue-600 hover:text-blue-800">
                      <ExternalLink size={16} />
                    </button>
                  </div>
                </td>
              </tr>
              
              <tr className="hover:bg-blue-50">
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="flex items-center">
                    <div className="flex-shrink-0 h-10 w-10 rounded-full bg-purple-100 flex items-center justify-center text-purple-700 font-semibold">
                      ER
                    </div>
                    <div className="ml-4">
                      <div className="text-sm font-medium text-gray-900">Elena Rodriguez</div>
                      <div className="text-xs text-gray-500">elena.r@example.com</div>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className="text-sm text-gray-900">Senior Claims Examiner</span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div>
                    <div className="flex items-center text-sm text-gray-900">
                      <span className="font-medium">14</span>
                      <span className="mx-1 text-gray-500">/</span>
                      <span>15</span>
                      <span className="ml-2">claims</span>
                    </div>
                    <div className="w-36 h-2 bg-gray-200 rounded-full mt-1">
                      <div className="h-2 bg-orange-500 rounded-full" style={{ width: '93%' }}></div>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                  17.5 minutes
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className="px-2 py-1 text-xs font-medium rounded-full text-red-800 bg-red-100">
                    Busy
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  <div className="flex space-x-2">
                    <button className="text-blue-600 hover:text-blue-800">
                      <Mail size={16} />
                    </button>
                    <button className="text-blue-600 hover:text-blue-800">
                      <Phone size={16} />
                    </button>
                    <button className="text-blue-600 hover:text-blue-800">
                      <ExternalLink size={16} />
                    </button>
                  </div>
                </td>
              </tr>
              
              <tr className="hover:bg-blue-50">
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="flex items-center">
                    <div className="flex-shrink-0 h-10 w-10 rounded-full bg-orange-100 flex items-center justify-center text-orange-700 font-semibold">
                      RW
                    </div>
                    <div className="ml-4">
                      <div className="text-sm font-medium text-gray-900">Robert Williams</div>
                      <div className="text-xs text-gray-500">robert.w@example.com</div>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className="text-sm text-gray-900">Claims Examiner</span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div>
                    <div className="flex items-center text-sm text-gray-900">
                      <span className="font-medium">9</span>
                      <span className="mx-1 text-gray-500">/</span>
                      <span>12</span>
                      <span className="ml-2">claims</span>
                    </div>
                    <div className="w-36 h-2 bg-gray-200 rounded-full mt-1">
                      <div className="h-2 bg-yellow-500 rounded-full" style={{ width: '75%' }}></div>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                  21.3 minutes
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className="px-2 py-1 text-xs font-medium rounded-full text-green-800 bg-green-100">
                    Available
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  <div className="flex space-x-2">
                    <button className="text-blue-600 hover:text-blue-800">
                      <Mail size={16} />
                    </button>
                    <button className="text-blue-600 hover:text-blue-800">
                      <Phone size={16} />
                    </button>
                    <button className="text-blue-600 hover:text-blue-800">
                      <ExternalLink size={16} />
                    </button>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        
        {/* Request Queue */}
        <div>
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-semibold text-gray-800">Active Request Queue</h3>
            <div className="flex items-center space-x-2">
              <div className="text-sm text-gray-500">
                Sort by:
              </div>
              <select className="border border-gray-300 rounded-md text-sm p-1">
                <option>Priority</option>
                <option>Date (Newest)</option>
                <option>Date (Oldest)</option>
                <option>Assigned To</option>
              </select>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <motion.div 
              whileHover={{ y: -2, boxShadow: "0 10px 15px -3px rgba(0, 0, 0, 0.1)" }}
              className="bg-white p-4 rounded-lg border border-red-200 shadow-sm"
            >
              <div className="flex justify-between items-start">
                <div>
                  <div className="flex items-center">
                    <span className="text-red-600 font-medium text-sm mr-2">High Priority</span>
                    <span className="bg-red-100 text-red-800 text-xs px-2 py-0.5 rounded-full">Urgent</span>
                  </div>
                  <h4 className="font-semibold mt-1">Operative Report - John Doe</h4>
                  <p className="text-sm text-gray-500">Case #123 • Added 1 hour ago</p>
                </div>
                <div>
                  <span className="px-2 py-1 bg-blue-100 text-blue-800 text-xs font-medium rounded-full">In Progress</span>
                </div>
              </div>
              
              <div className="mt-3 grid grid-cols-3 gap-2 text-xs">
                <div>
                  <p className="text-gray-500">Type:</p>
                  <p className="font-medium">Surgical Report</p>
                </div>
                <div>
                  <p className="text-gray-500">Assigned To:</p>
                  <p className="font-medium">Sarah Johnson</p>
                </div>
                <div>
                  <p className="text-gray-500">Pages:</p>
                  <p className="font-medium">15 pages</p>
                </div>
              </div>
              
              <div className="mt-3 flex justify-between items-center">
                <div className="flex space-x-1">
                  <button className="p-1 hover:bg-gray-100 rounded text-gray-500 hover:text-gray-700">
                    <FileText size={16} />
                  </button>
                  <button className="p-1 hover:bg-gray-100 rounded text-gray-500 hover:text-gray-700">
                    <User size={16} />
                  </button>
                  <button className="p-1 hover:bg-gray-100 rounded text-gray-500 hover:text-gray-700">
                    <AlertCircle size={16} />
                  </button>
                </div>
                <button className="text-blue-600 text-sm font-medium hover:underline flex items-center">
                  View Details
                  <ChevronDown size={14} className="ml-1" />
                </button>
              </div>
            </motion.div>
            
            <motion.div 
              whileHover={{ y: -2, boxShadow: "0 10px 15px -3px rgba(0, 0, 0, 0.1)" }}
              className="bg-white p-4 rounded-lg border border-yellow-200 shadow-sm"
            >
              <div className="flex justify-between items-start">
                <div>
                  <div className="flex items-center">
                    <span className="text-yellow-600 font-medium text-sm mr-2">Medium Priority</span>
                    <span className="bg-yellow-100 text-yellow-800 text-xs px-2 py-0.5 rounded-full">Standard</span>
                  </div>
                  <h4 className="font-semibold mt-1">MRI Results - Sarah Johnson</h4>
                  <p className="text-sm text-gray-500">Case #124 • Added 3 hours ago</p>
                </div>
                <div>
                  <span className="px-2 py-1 bg-yellow-100 text-yellow-800 text-xs font-medium rounded-full">Assigned</span>
                </div>
              </div>
              
              <div className="mt-3 grid grid-cols-3 gap-2 text-xs">
                <div>
                  <p className="text-gray-500">Type:</p>
                  <p className="font-medium">Diagnostic Imaging</p>
                </div>
                <div>
                  <p className="text-gray-500">Assigned To:</p>
                  <p className="font-medium">Michael Chen</p>
                </div>
                <div>
                  <p className="text-gray-500">Pages:</p>
                  <p className="font-medium">8 pages</p>
                </div>
              </div>
              
              <div className="mt-3 flex justify-between items-center">
                <div className="flex space-x-1">
                  <button className="p-1 hover:bg-gray-100 rounded text-gray-500 hover:text-gray-700">
                    <FileText size={16} />
                  </button>
                  <button className="p-1 hover:bg-gray-100 rounded text-gray-500 hover:text-gray-700">
                    <User size={16} />
                  </button>
                  <button className="p-1 hover:bg-gray-100 rounded text-gray-500 hover:text-gray-700">
                    <AlertCircle size={16} />
                  </button>
                </div>
                <button className="text-blue-600 text-sm font-medium hover:underline flex items-center">
                  View Details
                  <ChevronDown size={14} className="ml-1" />
                </button>
              </div>
            </motion.div>
            
            <motion.div 
              whileHover={{ y: -2, boxShadow: "0 10px 15px -3px rgba(0, 0, 0, 0.1)" }}
              className="bg-white p-4 rounded-lg border border-green-200 shadow-sm"
            >
              <div className="flex justify-between items-start">
                <div>
                  <div className="flex items-center">
                    <span className="text-green-600 font-medium text-sm mr-2">Low Priority</span>
                    <span className="bg-green-100 text-green-800 text-xs px-2 py-0.5 rounded-full">Routine</span>
                  </div>
                  <h4 className="font-semibold mt-1">Physical Therapy Notes - Michael Chen</h4>
                  <p className="text-sm text-gray-500">Case #125 • Added 5 hours ago</p>
                </div>
                <div>
                  <span className="px-2 py-1 bg-gray-100 text-gray-800 text-xs font-medium rounded-full">Unassigned</span>
                </div>
              </div>
              
              <div className="mt-3 grid grid-cols-3 gap-2 text-xs">
                <div>
                  <p className="text-gray-500">Type:</p>
                  <p className="font-medium">Treatment Notes</p>
                </div>
                <div>
                  <p className="text-gray-500">Assigned To:</p>
                  <p className="font-medium">-</p>
                </div>
                <div>
                  <p className="text-gray-500">Pages:</p>
                  <p className="font-medium">12 pages</p>
                </div>
              </div>
              
              <div className="mt-3 flex justify-between items-center">
                <div className="flex space-x-1">
                  <button className="p-1 hover:bg-gray-100 rounded text-gray-500 hover:text-gray-700">
                    <FileText size={16} />
                  </button>
                  <button className="p-1 hover:bg-gray-100 rounded text-gray-500 hover:text-gray-700">
                    <User size={16} />
                  </button>
                  <button className="p-1 hover:bg-gray-100 rounded text-gray-500 hover:text-gray-700">
                    <AlertCircle size={16} />
                  </button>
                </div>
                <button className="text-blue-600 text-sm font-medium hover:underline flex items-center">
                  View Details
                  <ChevronDown size={14} className="ml-1" />
                </button>
              </div>
            </motion.div>
            
            <motion.div 
              whileHover={{ y: -2, boxShadow: "0 10px 15px -3px rgba(0, 0, 0, 0.1)" }}
              className="bg-white p-4 rounded-lg border border-orange-200 shadow-sm"
            >
              <div className="flex justify-between items-start">
                <div>
                  <div className="flex items-center">
                    <span className="text-orange-600 font-medium text-sm mr-2">Medium Priority</span>
                    <span className="bg-orange-100 text-orange-800 text-xs px-2 py-0.5 rounded-full">Standard</span>
                  </div>
                  <h4 className="font-semibold mt-1">Initial Evaluation - Robert Williams</h4>
                  <p className="text-sm text-gray-500">Case #126 • Added 6 hours ago</p>
                </div>
                <div>
                  <span className="px-2 py-1 bg-green-100 text-green-800 text-xs font-medium rounded-full">Complete</span>
                </div>
              </div>
              
              <div className="mt-3 grid grid-cols-3 gap-2 text-xs">
                <div>
                  <p className="text-gray-500">Type:</p>
                  <p className="font-medium">Medical Evaluation</p>
                </div>
                <div>
                  <p className="text-gray-500">Completed By:</p>
                  <p className="font-medium">Elena Rodriguez</p>
                </div>
                <div>
                  <p className="text-gray-500">Pages:</p>
                  <p className="font-medium">7 pages</p>
                </div>
              </div>
              
              <div className="mt-3 flex justify-between items-center">
                <div className="flex space-x-1">
                  <button className="p-1 hover:bg-gray-100 rounded text-gray-500 hover:text-gray-700">
                    <FileText size={16} />
                  </button>
                  <button className="p-1 hover:bg-gray-100 rounded text-gray-500 hover:text-gray-700">
                    <User size={16} />
                  </button>
                  <button className="p-1 hover:bg-gray-100 rounded text-gray-500 hover:text-gray-700">
                    <AlertCircle size={16} />
                  </button>
                </div>
                <button className="text-blue-600 text-sm font-medium hover:underline flex items-center">
                  View Details
                  <ChevronDown size={14} className="ml-1" />
                </button>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SupervisorHierarchy;