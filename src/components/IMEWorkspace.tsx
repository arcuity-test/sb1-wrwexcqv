import React, { useState } from 'react';
import { Clock, Calendar, FileText, Search, Filter, BarChart3, CheckCircle, ListFilter, ChevronDown, FileCheck, User } from 'lucide-react';
import IMETimelineView from './IMETimelineView';

const IMEWorkspace: React.FC = () => {
  const [activeTab, setActiveTab] = useState('timeline');
  
  return (
    <div className="bg-white rounded-lg shadow-lg overflow-hidden">
      {/* Header */}
      <div className="bg-purple-700 text-white p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center">
            <FileText className="mr-2" size={24} />
            <div>
              <h2 className="text-xl font-bold">Independent Medical Evaluation</h2>
              <p className="text-sm text-purple-200">Analysis & Documentation</p>
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <div className="flex items-center">
              <div className="w-8 h-8 bg-purple-500 rounded-full flex items-center justify-center text-white font-bold mr-2">
                DR
              </div>
              <div>
                <p className="text-sm font-medium">Dr. Thomas Anderson</p>
                <p className="text-xs text-purple-200">Orthopedic Specialist</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-gray-200">
        <button 
          className={`flex-1 py-3 text-sm font-medium ${
            activeTab === 'timeline'
              ? 'text-purple-600 border-b-2 border-purple-600'
              : 'text-gray-600 hover:text-gray-800'
          }`}
          onClick={() => setActiveTab('timeline')}
        >
          Timeline
        </button>
        <button 
          className={`flex-1 py-3 text-sm font-medium ${
            activeTab === 'records'
              ? 'text-purple-600 border-b-2 border-purple-600'
              : 'text-gray-600 hover:text-gray-800'
          }`}
          onClick={() => setActiveTab('records')}
        >
          Records
        </button>
        <button 
          className={`flex-1 py-3 text-sm font-medium ${
            activeTab === 'analysis'
              ? 'text-purple-600 border-b-2 border-purple-600'
              : 'text-gray-600 hover:text-gray-800'
          }`}
          onClick={() => setActiveTab('analysis')}
        >
          Analysis
        </button>
        <button 
          className={`flex-1 py-3 text-sm font-medium ${
            activeTab === 'report'
              ? 'text-purple-600 border-b-2 border-purple-600'
              : 'text-gray-600 hover:text-gray-800'
          }`}
          onClick={() => setActiveTab('report')}
        >
          Report
        </button>
      </div>
      
      {/* Main Content */}
      {activeTab === 'timeline' && (
        <IMETimelineView 
          patientName="William Nhoc Chuong"
          patientDOB="09/13/1968"
          patientId="60D36C345E"
        />
      )}
      
      {activeTab === 'records' && (
        <div className="p-6">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-lg font-semibold text-gray-800">Medical Records</h3>
            <div className="flex space-x-2">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search records..."
                  className="pl-8 pr-4 py-2 border border-gray-300 rounded-lg text-sm"
                />
                <Search className="absolute left-2.5 top-2.5 text-gray-400" size={15} />
              </div>
              <button className="flex items-center text-gray-600 text-sm border border-gray-300 rounded-lg px-3 py-2">
                <Filter size={15} className="mr-1" />
                Filter
                <ChevronDown size={15} className="ml-1" />
              </button>
              <button className="flex items-center text-gray-600 text-sm border border-gray-300 rounded-lg px-3 py-2">
                <ListFilter size={15} className="mr-1" />
                Sort
                <ChevronDown size={15} className="ml-1" />
              </button>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
            <div className="bg-white p-3 rounded-lg shadow-sm border-2 border-purple-200 flex items-center justify-between">
              <div>
                <p className="text-xs text-gray-500">Documents</p>
                <p className="text-2xl font-bold text-purple-600">143</p>
              </div>
              <div className="w-10 h-10 rounded-full bg-purple-100 flex items-center justify-center text-purple-600">
                <FileText size={20} />
              </div>
            </div>
            <div className="bg-white p-3 rounded-lg shadow-sm border-2 border-blue-200 flex items-center justify-between">
              <div>
                <p className="text-xs text-gray-500">Date Range</p>
                <p className="text-lg font-bold text-blue-600">2013 - 2023</p>
              </div>
              <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600">
                <Calendar size={20} />
              </div>
            </div>
            <div className="bg-white p-3 rounded-lg shadow-sm border-2 border-green-200 flex items-center justify-between">
              <div>
                <p className="text-xs text-gray-500">Reviewed</p>
                <p className="text-2xl font-bold text-green-600">78%</p>
              </div>
              <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center text-green-600">
                <CheckCircle size={20} />
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden mb-6">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Document
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Date
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Source
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Type
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Status
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                <tr className="hover:bg-purple-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="flex-shrink-0 h-8 w-8 bg-red-100 rounded-lg flex items-center justify-center text-red-600">
                        <FileText size={16} />
                      </div>
                      <div className="ml-3">
                        <div className="text-sm font-medium text-gray-900">ED Admission Notes</div>
                        <div className="text-xs text-gray-500">5 pages</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900">03/03/2020</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900">MLK Community Hospital</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    Hospital Record
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full bg-green-100 text-green-800">
                      Reviewed
                    </span>
                  </td>
                </tr>
                <tr className="hover:bg-purple-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="flex-shrink-0 h-8 w-8 bg-blue-100 rounded-lg flex items-center justify-center text-blue-600">
                        <FileText size={16} />
                      </div>
                      <div className="ml-3">
                        <div className="text-sm font-medium text-gray-900">MRI Report - Spinal</div>
                        <div className="text-xs text-gray-500">3 pages</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900">03/04/2020</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900">MLK Community Hospital</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    Radiology
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full bg-green-100 text-green-800">
                      Reviewed
                    </span>
                  </td>
                </tr>
                <tr className="hover:bg-purple-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="flex-shrink-0 h-8 w-8 bg-green-100 rounded-lg flex items-center justify-center text-green-600">
                        <FileText size={16} />
                      </div>
                      <div className="ml-3">
                        <div className="text-sm font-medium text-gray-900">Discharge Summary</div>
                        <div className="text-xs text-gray-500">10 pages</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900">04/23/2020</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900">Rancho Los Amigos Rehab</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    Hospital Record
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full bg-green-100 text-green-800">
                      Reviewed
                    </span>
                  </td>
                </tr>
                <tr className="hover:bg-purple-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="flex-shrink-0 h-8 w-8 bg-purple-100 rounded-lg flex items-center justify-center text-purple-600">
                        <FileText size={16} />
                      </div>
                      <div className="ml-3">
                        <div className="text-sm font-medium text-gray-900">Lab Results</div>
                        <div className="text-xs text-gray-500">4 pages</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900">03/06/2020</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900">MLK Community Hospital</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    Laboratory
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full bg-yellow-100 text-yellow-800">
                      In Progress
                    </span>
                  </td>
                </tr>
                <tr className="hover:bg-purple-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="flex-shrink-0 h-8 w-8 bg-orange-100 rounded-lg flex items-center justify-center text-orange-600">
                        <FileText size={16} />
                      </div>
                      <div className="ml-3">
                        <div className="text-sm font-medium text-gray-900">Podiatry Notes</div>
                        <div className="text-xs text-gray-500">2 pages</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900">10/05/2020</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900">Diana Michelle, DPM</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    Outpatient Visit
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full bg-green-100 text-green-800">
                      Reviewed
                    </span>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      )}

      {activeTab === 'analysis' && (
        <div className="p-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Medical Analysis</h3>
          
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 mb-6">
            <h4 className="font-medium text-purple-800 mb-2">Key Findings Summary</h4>
            <ul className="space-y-2 text-sm">
              <li className="flex items-start">
                <div className="flex-shrink-0 h-5 w-5 rounded-full bg-red-100 flex items-center justify-center mt-0.5 mr-2">
                  <span className="text-red-600 text-xs font-bold">1</span>
                </div>
                <p>Long-standing Type 2 Diabetes Mellitus with suboptimal control (HbA1c ~8.0%) led to progressive small vessel disease, resulting in premature cerebrovascular and spinal vascular events.</p>
              </li>
              <li className="flex items-start">
                <div className="flex-shrink-0 h-5 w-5 rounded-full bg-red-100 flex items-center justify-center mt-0.5 mr-2">
                  <span className="text-red-600 text-xs font-bold">2</span>
                </div>
                <p>Patient experienced an ischemic stroke at age 45 (2013) with left facial weakness, indicating early cerebrovascular disease related to diabetes.</p>
              </li>
              <li className="flex items-start">
                <div className="flex-shrink-0 h-5 w-5 rounded-full bg-red-100 flex items-center justify-center mt-0.5 mr-2">
                  <span className="text-red-600 text-xs font-bold">3</span>
                </div>
                <p>March 2020 spinal cord infarction at conus medullaris occurred with severe hyperglycemia (432 mg/dL) and resulted in paraplegia, neurogenic bladder, and neuropathic pain.</p>
              </li>
              <li className="flex items-start">
                <div className="flex-shrink-0 h-5 w-5 rounded-full bg-red-100 flex items-center justify-center mt-0.5 mr-2">
                  <span className="text-red-600 text-xs font-bold">4</span>
                </div>
                <p>Multiple risk factors: obesity (BMI 31.7 pre-event), daily alcohol consumption, sedentary lifestyle, family history, and Hispanic ethnicity (higher T2DM risk).</p>
              </li>
            </ul>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <div>
              <h4 className="font-medium text-purple-800 mb-2">Causation Analysis</h4>
              <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 h-full">
                <p className="text-sm mb-3">Strong evidence indicates that the patient's spinal cord infarction is causally related to his longstanding diabetes mellitus through the following mechanisms:</p>
                <ul className="space-y-2 text-sm">
                  <li className="flex items-start">
                    <div className="text-purple-500 mr-2">•</div>
                    <p>Chronic hyperglycemia (HbA1c ~8%) causing progressive microvascular damage</p>
                  </li>
                  <li className="flex items-start">
                    <div className="text-purple-500 mr-2">•</div>
                    <p>Small vessel disease affecting spinal cord vasculature (no large vessel occlusion identified)</p>
                  </li>
                  <li className="flex items-start">
                    <div className="text-purple-500 mr-2">•</div>
                    <p>Acute severe hyperglycemia (432 mg/dL) at time of infarct, causing prothrombotic state</p>
                  </li>
                  <li className="flex items-start">
                    <div className="text-purple-500 mr-2">•</div>
                    <p>Evidence of systemic atherosclerosis on imaging (scattered calcifications)</p>
                  </li>
                  <li className="flex items-start">
                    <div className="text-purple-500 mr-2">•</div>
                    <p>Prior cerebral infarct (2013) showing pattern of vascular vulnerability</p>
                  </li>
                  <li className="flex items-start">
                    <div className="text-purple-500 mr-2">•</div>
                    <p>Absence of other pathology (negative hypercoagulable panel, no cardiac source)</p>
                  </li>
                </ul>
              </div>
            </div>
            <div>
              <h4 className="font-medium text-purple-800 mb-2">Diabetes Progression</h4>
              <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 h-full">
                <p className="text-sm mb-3">The patient's diabetes demonstrates a typical progression pattern with accelerated vascular complications:</p>
                <ul className="space-y-2 text-sm">
                  <li className="flex items-start">
                    <div className="text-purple-500 mr-2">•</div>
                    <p>Early onset of vascular complications (stroke at age 45)</p>
                  </li>
                  <li className="flex items-start">
                    <div className="text-purple-500 mr-2">•</div>
                    <p>Suboptimal control despite dual oral therapy (metformin + glipizide)</p>
                  </li>
                  <li className="flex items-start">
                    <div className="text-purple-500 mr-2">•</div>
                    <p>Progression to insulin requirement during hospitalization</p>
                  </li>
                  <li className="flex items-start">
                    <div className="text-purple-500 mr-2">•</div>
                    <p>Evidence of metabolic syndrome (obesity, hyperglycemia, likely dyslipidemia)</p>
                  </li>
                  <li className="flex items-start">
                    <div className="text-purple-500 mr-2">•</div>
                    <p>Development of infection susceptibility (toe infection in September 2020)</p>
                  </li>
                  <li className="flex items-start">
                    <div className="text-purple-500 mr-2">•</div>
                    <p>Development of hypertension (diagnosed by October 2020)</p>
                  </li>
                </ul>
              </div>
            </div>
          </div>
          
          <div className="mb-6">
            <h4 className="font-medium text-purple-800 mb-2">Disability and Functional Impact</h4>
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
              <p className="text-sm mb-3">The patient's current disability status is a direct consequence of diabetes-related spinal cord infarction:</p>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                <div className="border border-gray-100 rounded-lg p-3 bg-gray-50">
                  <h5 className="font-medium text-gray-800 mb-2">Mobility</h5>
                  <ul className="space-y-1 text-gray-600">
                    <li>• Paraplegia with wheelchair dependence</li>
                    <li>• Unable to ambulate independently</li>
                    <li>• Can perform transfers with minimal assistance</li>
                    <li>• Upper body strength preserved</li>
                    <li>• Uses custom ultralight manual wheelchair</li>
                  </ul>
                </div>
                <div className="border border-gray-100 rounded-lg p-3 bg-gray-50">
                  <h5 className="font-medium text-gray-800 mb-2">Neurological</h5>
                  <ul className="space-y-1 text-gray-600">
                    <li>• Neurogenic bladder requiring management</li>
                    <li>• Neurogenic bowel requiring regimen</li>
                    <li>• Neuropathic pain in buttocks/legs</li>
                    <li>• Decreased sensation below injury level</li>
                    <li>• Increased risk for pressure injuries</li>
                  </ul>
                </div>
                <div className="border border-gray-100 rounded-lg p-3 bg-gray-50">
                  <h5 className="font-medium text-gray-800 mb-2">Medical Management</h5>
                  <ul className="space-y-1 text-gray-600">
                    <li>• Complex medication regimen</li>
                    <li>• Requires regular specialist follow-ups</li>
                    <li>• More challenging diabetes management</li>
                    <li>• Requires ongoing rehabilitative care</li>
                    <li>• Increased caregiver support needs</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
      
      {activeTab === 'report' && (
        <div className="p-6">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-lg font-semibold text-gray-800">IME Report Generator</h3>
            <div className="flex space-x-2">
              <button className="px-4 py-2 bg-purple-600 text-white rounded-lg text-sm font-medium hover:bg-purple-700 flex items-center">
                <FileCheck className="mr-1" size={16} />
                Generate Report
              </button>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Report Template Selection */}
            <div className="col-span-1">
              <h4 className="font-medium text-gray-700 mb-3">Report Template</h4>
              <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
                <div className="space-y-3">
                  <div className="flex items-center px-3 py-2 bg-purple-100 border border-purple-300 rounded-md">
                    <input
                      type="radio"
                      id="template1"
                      name="template"
                      className="h-4 w-4 text-purple-600 focus:ring-purple-500"
                      checked
                    />
                    <label htmlFor="template1" className="ml-2 text-sm text-gray-700 font-medium">
                      Diabetes Causation Analysis
                    </label>
                  </div>
                  <div className="flex items-center px-3 py-2 border border-gray-200 rounded-md">
                    <input
                      type="radio"
                      id="template2"
                      name="template"
                      className="h-4 w-4 text-purple-600 focus:ring-purple-500"
                    />
                    <label htmlFor="template2" className="ml-2 text-sm text-gray-700">
                      Standard IME Report
                    </label>
                  </div>
                  <div className="flex items-center px-3 py-2 border border-gray-200 rounded-md">
                    <input
                      type="radio"
                      id="template3"
                      name="template"
                      className="h-4 w-4 text-purple-600 focus:ring-purple-500"
                    />
                    <label htmlFor="template3" className="ml-2 text-sm text-gray-700">
                      Impairment Rating
                    </label>
                  </div>
                  <div className="flex items-center px-3 py-2 border border-gray-200 rounded-md">
                    <input
                      type="radio"
                      id="template4"
                      name="template"
                      className="h-4 w-4 text-purple-600 focus:ring-purple-500"
                    />
                    <label htmlFor="template4" className="ml-2 text-sm text-gray-700">
                      Work Capacity Evaluation
                    </label>
                  </div>
                </div>
                
                <div className="mt-4">
                  <h5 className="text-sm font-medium text-gray-700 mb-2">Options</h5>
                  <div className="space-y-2">
                    <div className="flex items-center">
                      <input
                        type="checkbox"
                        id="includeTimeline"
                        className="h-4 w-4 text-purple-600 focus:ring-purple-500"
                        checked
                      />
                      <label htmlFor="includeTimeline" className="ml-2 text-sm text-gray-700">
                        Include Timeline View
                      </label>
                    </div>
                    <div className="flex items-center">
                      <input
                        type="checkbox"
                        id="includeCausalMap"
                        className="h-4 w-4 text-purple-600 focus:ring-purple-500"
                        checked
                      />
                      <label htmlFor="includeCausalMap" className="ml-2 text-sm text-gray-700">
                        Include Causal Relationship Map
                      </label>
                    </div>
                    <div className="flex items-center">
                      <input
                        type="checkbox"
                        id="includeImaging"
                        className="h-4 w-4 text-purple-600 focus:ring-purple-500"
                      />
                      <label htmlFor="includeImaging" className="ml-2 text-sm text-gray-700">
                        Include Imaging Findings
                      </label>
                    </div>
                    <div className="flex items-center">
                      <input
                        type="checkbox"
                        id="includeTreatment"
                        className="h-4 w-4 text-purple-600 focus:ring-purple-500"
                        checked
                      />
                      <label htmlFor="includeTreatment" className="ml-2 text-sm text-gray-700">
                        Include Treatment Recommendations
                      </label>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Report Preview */}
            <div className="col-span-2">
              <h4 className="font-medium text-gray-700 mb-3">Report Preview</h4>
              <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-5">
                <div className="text-center mb-6">
                  <h2 className="text-xl font-bold text-gray-800">INDEPENDENT MEDICAL EVALUATION</h2>
                  <p className="text-gray-600 mt-1">RE: CHUONG, William Nhoc</p>
                  <p className="text-gray-600">DOB: 09/13/1968</p>
                  <p className="text-gray-600">CASE #: 60D36C345E</p>
                </div>
                
                <div className="mb-4">
                  <h3 className="font-bold text-gray-800 border-b pb-1 mb-2">HISTORY OF PRESENT ILLNESS</h3>
                  <p className="text-sm text-gray-700">
                    Mr. Chuong is a 56-year-old male with a history of Type 2 Diabetes Mellitus who experienced a spinal cord infarction at the conus medullaris level in March 2020, resulting in paraplegia. This evaluation was requested to assess the causal relationship between his diabetes and the spinal vascular event.
                  </p>
                </div>
                
                <div className="mb-4">
                  <h3 className="font-bold text-gray-800 border-b pb-1 mb-2">PAST MEDICAL HISTORY</h3>
                  <div className="text-sm text-gray-700">
                    <p>1. Type 2 Diabetes Mellitus - diagnosed prior to 2013, treated with:</p>
                    <ul className="list-disc ml-6 my-1">
                      <li>Metformin 1000mg BID</li>
                      <li>Glipizide 5mg daily (2.5mg BID)</li>
                    </ul>
                    <p className="mt-2">2. Ischemic stroke (2013) - left facial weakness, fully recovered</p>
                    <p>3. Lumbar disc herniation - chronic back pain</p>
                    <p>4. Obesity - BMI 31.7 in March 2020 (resolved by October 2020)</p>
                    <p>5. Hypertension - diagnosed after spinal cord injury</p>
                  </div>
                </div>
                
                <div className="mb-4">
                  <h3 className="font-bold text-gray-800 border-b pb-1 mb-2">FINDINGS AND MEDICAL OPINION</h3>
                  <p className="text-sm text-gray-700 mb-2">
                    After thorough review of all available medical records and the patient's medical timeline, it is my opinion with reasonable medical certainty that:
                  </p>
                  <p className="text-sm text-gray-700">
                    1. Mr. Chuong's spinal cord infarction has a DIRECT causal relationship to his longstanding, poorly controlled Type 2 Diabetes Mellitus. This conclusion is supported by:
                  </p>
                  <ul className="list-disc ml-6 my-1 text-sm text-gray-700">
                    <li>Presence of progressive small vessel disease typical in long-term diabetes</li>
                    <li>Extremely elevated blood glucose (432 mg/dL) at time of infarction</li>
                    <li>Prior cerebrovascular event (2013 stroke) indicating systemic vascular vulnerability</li>
                    <li>Absence of other identifiable causes (negative workup for other etiologies)</li>
                    <li>Pattern of disease consistent with diabetic microvascular complications</li>
                  </ul>
                  <p className="text-sm text-gray-700 mt-2">
                    2. Contributing factors that accelerated his diabetic vascular disease include:
                  </p>
                  <ul className="list-disc ml-6 my-1 text-sm text-gray-700">
                    <li>Suboptimal glycemic control (HbA1c ~8.0%)</li>
                    <li>Obesity (BMI 31.7 pre-event)</li>
                    <li>Daily alcohol consumption</li>
                    <li>Sedentary lifestyle and poor diet adherence</li>
                    <li>Genetic predisposition (family history and Hispanic ethnicity)</li>
                  </ul>
                </div>
                
                <div>
                  <h3 className="font-bold text-gray-800 border-b pb-1 mb-2">TREATMENT RECOMMENDATIONS</h3>
                  <div className="text-sm text-gray-700">
                    <p>Based on current condition, I recommend:</p>
                    <ol className="list-decimal ml-6 my-2 space-y-1">
                      <p>1. Tighter glycemic control: Target HbA1c ≤7.0%</p>
                      <p>2. Prescription for Naproxen 500mg BID for pain and inflammation</p>
                      <p>3. Physical therapy referral</p>
                      <p>4. Work restrictions: No lifting &gt;10 lbs, no overhead work, no climbing</p>
                      <p>5. Follow-up appointment scheduled for 2 weeks postoperatively.</p>
                    </ol>
                  </div>
                </div>
                
                <div className="mt-6 pt-4 border-t border-gray-200 text-sm">
                  <div className="flex">
                    <div className="w-1/3">
                      <p>Date: 04/15/2025</p>
                    </div>
                    <div className="w-2/3 text-right">
                      <p className="font-medium">Thomas Anderson, MD</p>
                      <p>Board Certified Orthopedic Specialist</p>
                      <p>License #: CA124578</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default IMEWorkspace;