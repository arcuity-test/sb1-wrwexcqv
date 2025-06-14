import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Calendar, 
  Clock, 
  Activity, 
  User, 
  FileText, 
  AlertTriangle, 
  ArrowRight,
  CheckCircle2, 
  X, 
  Plus,
  Brain, 
  Heart,
  PlusCircle,
  MinusCircle,
  ChevronDown,
  ChevronUp,
  PanelLeftOpen,
  PanelRightOpen,
  Info
} from 'lucide-react';

interface TimelineEvent {
  id: string;
  date: string;
  title: string;
  description: string;
  type: 'stroke' | 'diabetes' | 'complication' | 'treatment' | 'general';
  details?: string[];
  labValues?: {
    name: string;
    value: string;
    normal?: string;
  }[];
  expanded?: boolean;
}

interface CausalConnection {
  from: string;
  to: string;
  description: string;
}

interface IMETimelineViewProps {
  patientName: string;
  patientDOB: string;
  patientId: string;
}

const IMETimelineView: React.FC<IMETimelineViewProps> = ({
  patientName = "William Nhoc Chuong",
  patientDOB = "09/13/1968",
  patientId = "60D36C345E"
}) => {
  const [events, setEvents] = useState<TimelineEvent[]>([
    {
      id: '1',
      date: '2013',
      title: 'Ischemic Stroke',
      description: 'Left facial weakness at age 45; patient recovered fully with no lasting deficits',
      type: 'stroke',
      details: [
        'Told to improve diet afterwards',
        'Indicates early vascular disease related to diabetes risk factors',
        'Full recovery with no residual deficits'
      ],
      expanded: false
    },
    {
      id: '2',
      date: '2013-2020',
      title: 'Diabetes Management',
      description: 'Type 2 Diabetes treated with oral medications',
      type: 'diabetes',
      details: [
        'Metformin 1000mg BID',
        'Glipizide 5mg daily (2.5mg BID)',
        'Poor diet control reported',
        'Sedentary lifestyle',
        'Daily alcohol consumption (beer)'
      ],
      labValues: [
        { name: 'HbA1c', value: '~8.0%', normal: '<7.0%' }
      ],
      expanded: false
    },
    {
      id: '3',
      date: '03/03/2020',
      title: 'Acute Onset of Bilateral Leg Weakness',
      description: 'Patient unable to stand; admitted to MLK Community Hospital ED',
      type: 'stroke',
      details: [
        'Blood glucose 432 mg/dL on admission',
        'Emergency MRI and CT performed',
        'Acute urinary retention noted',
        'Initial diagnosis: Diabetes mellitus out of control (E11.65)'
      ],
      labValues: [
        { name: 'Blood Glucose', value: '432 mg/dL', normal: '70-140 mg/dL' },
        { name: 'BP', value: '144/76 mmHg', normal: '<130/80 mmHg' }
      ],
      expanded: false
    },
    {
      id: '4',
      date: '03/04/2020',
      title: 'Diagnosis of Spinal Cord Infarction',
      description: 'MRI confirmed acute conus medullaris infarction',
      type: 'stroke',
      details: [
        'No arterial dissection found',
        'No cardiac embolus identified',
        'Etiology believed to be small vessel disease from diabetes',
        'Scattered atherosclerotic calcifications noted on imaging',
        'Hypercoagulable panel negative'
      ],
      expanded: false
    },
    {
      id: '5',
      date: '03/05/2020 - 03/19/2020',
      title: 'Inpatient Hospitalization',
      description: 'Treatment for spinal cord infarct and hyperglycemia',
      type: 'treatment',
      details: [
        'Started on insulin (glargine + lispro sliding scale)',
        'Clopidogrel (Plavix) and aspirin for anti-platelet therapy',
        'High-dose atorvastatin (Lipitor) for dyslipidemia',
        'Foley catheter placed for neurogenic bladder',
        'Physical therapy initiated for mobility',
        'Heparin 5,000 units SC q12h for DVT prophylaxis'
      ],
      labValues: [
        { name: 'WBC', value: '6.1 x10^3/µL', normal: '4.5-11.0 x10^3/µL' },
        { name: 'Platelets', value: 'Low (thrombocytopenia)', normal: '150-450 x10^3/µL' }
      ],
      expanded: false
    },
    {
      id: '6',
      date: '03/19/2020 - 04/23/2020',
      title: 'Inpatient Rehabilitation',
      description: 'Admitted to Rancho Los Amigos Rehabilitation Center',
      type: 'treatment',
      details: [
        'Physical therapy for wheelchair transfers and mobility',
        'Occupational therapy for ADLs',
        'Bladder/bowel training program',
        'Pressure sore prevention education (attended class 3/27/2020)',
        'Diabetic diet education',
        'Neuropathic pain managed with gabapentin',
        'Diabetes regimen stabilized'
      ],
      expanded: false
    },
    {
      id: '7',
      date: '04/23/2020',
      title: 'Discharge to Home',
      description: 'Patient discharged with wheelchair and medical equipment',
      type: 'general',
      details: [
        'Remained wheelchair-dependent with paraplegia',
        'Some improvement in leg movement but not ambulatory',
        'Ongoing medications: insulin, oral diabetes meds, clopidogrel, atorvastatin',
        'Provided with ultralight manual wheelchair and standing frame',
        'Discharged to single-level home with wife/family for support'
      ],
      expanded: false
    },
    {
      id: '8',
      date: '07/06/2020',
      title: 'ED Visit for Neuropathic Pain',
      description: 'Burning pain in buttocks/thigh area',
      type: 'complication',
      details: [
        'No fever or acute infection',
        'Pain managed conservatively',
        'Advised to adjust gabapentin dose',
        'Pain was controlled with current regimen'
      ],
      expanded: false
    },
    {
      id: '9',
      date: '09/2020',
      title: 'Right Great Toe Infection',
      description: 'Paronychia due to ingrown toenail',
      type: 'complication',
      details: [
        'Required IV antibiotics',
        'Diabetes likely contributed to infection susceptibility',
        'Decreased sensation from paraplegia delayed detection'
      ],
      expanded: false
    },
    {
      id: '10',
      date: '10/05/2020',
      title: 'Podiatry Follow-up',
      description: 'Resolving right great toe infection',
      type: 'treatment',
      details: [
        'Treatment of bilateral ingrown nails',
        'Tinea pedis (foot fungus) noted and treated',
        'Weight loss noted - "obesity resolved"',
        'Hypertension noted as new diagnosis',
        'Continued on Plavix'
      ],
      expanded: false
    },
    {
      id: '11',
      date: '11/25/2020',
      title: 'Ongoing Podiatry Care',
      description: 'Monitoring of foot health',
      type: 'treatment',
      details: [
        'No active ulceration present',
        'Routine nail care and skin checks',
        'Preventative diabetic foot care maintained'
      ],
      expanded: false
    }
  ]);

  const [connections] = useState<CausalConnection[]>([
    {
      from: '1',
      to: '2',
      description: 'Early vascular damage from uncontrolled diabetes led to 2013 stroke'
    },
    {
      from: '2',
      to: '3',
      description: 'Chronic hyperglycemia led to vascular vulnerability'
    },
    {
      from: '3',
      to: '4',
      description: 'Extreme hyperglycemia (432 mg/dL) likely contributed to spinal infarction'
    },
    {
      from: '2',
      to: '9',
      description: 'Diabetic neuropathy and immune dysfunction increased infection risk'
    },
    {
      from: '4',
      to: '8',
      description: 'Spinal cord infarction caused neuropathic pain'
    }
  ]);

  const [showCausalConnections, setShowCausalConnections] = useState(true);
  const [filterType, setFilterType] = useState<string | null>(null);
  const [causationFocus, setCausationFocus] = useState<string | null>(null);
  const [detailsView, setDetailsView] = useState<string | null>(null);
  const [showPatientInfo, setShowPatientInfo] = useState(true);
  const [timelineLayout, setTimelineLayout] = useState<'vertical' | 'horizontal'>('vertical');

  // Toggle expanding a timeline event
  const toggleEventExpanded = (id: string) => {
    setEvents(prevEvents => 
      prevEvents.map(event => 
        event.id === id 
          ? { ...event, expanded: !event.expanded } 
          : event
      )
    );
  };

  // Filter visible events
  const filteredEvents = filterType 
    ? events.filter(event => event.type === filterType) 
    : events;

  // Set causation focus
  const handleSetCausationFocus = (id: string | null) => {
    if (causationFocus === id) {
      setCausationFocus(null);
    } else {
      setCausationFocus(id);
    }
  };

  // Get relevant connections
  const getRelevantConnections = () => {
    if (!causationFocus) return connections;
    return connections.filter(conn => conn.from === causationFocus || conn.to === causationFocus);
  };

  // Get event by ID
  const getEventById = (id: string) => {
    return events.find(event => event.id === id);
  };

  const getEventIcon = (type: string) => {
    switch (type) {
      case 'stroke':
        return <Brain className="text-red-500" size={20} />;
      case 'diabetes':
        return <Activity className="text-purple-500" size={20} />;
      case 'complication':
        return <AlertTriangle className="text-orange-500" size={20} />;
      case 'treatment':
        return <Heart className="text-green-500" size={20} />;
      case 'general':
        return <Info className="text-blue-500" size={20} />;
      default:
        return <Calendar className="text-gray-500" size={20} />;
    }
  };

  const getEventColor = (type: string) => {
    switch (type) {
      case 'stroke':
        return 'border-red-200 bg-red-50';
      case 'diabetes':
        return 'border-purple-200 bg-purple-50';
      case 'complication':
        return 'border-orange-200 bg-orange-50';
      case 'treatment':
        return 'border-green-200 bg-green-50';
      case 'general':
        return 'border-blue-200 bg-blue-50';
      default:
        return 'border-gray-200 bg-gray-50';
    }
  };

  const formatAge = (dateString: string) => {
    // Simple calculation, assumes year format
    try {
      // Check if it's a year only
      if (dateString.length === 4) {
        const year = parseInt(dateString);
        const birthYear = new Date(patientDOB).getFullYear();
        return `Age ${year - birthYear}`;
      }
      
      // If date has month/day/year
      const date = new Date(dateString);
      const birthDate = new Date(patientDOB);
      let age = date.getFullYear() - birthDate.getFullYear();
      
      // Adjust if birthday hasn't occurred yet in the event year
      const birthMonth = birthDate.getMonth();
      const eventMonth = date.getMonth();
      
      if (eventMonth < birthMonth || (eventMonth === birthMonth && date.getDate() < birthDate.getDate())) {
        age--;
      }
      
      return `Age ${age}`;
    } catch {
      // If format isn't parseable, return empty string
      return '';
    }
  };

  const showDetailedView = (id: string) => {
    setDetailsView(id);
  };

  const closeDetailedView = () => {
    setDetailsView(null);
  };

  return (
    <div className="bg-white rounded-lg shadow-lg overflow-hidden">
      {/* Header */}
      <div className="bg-purple-700 text-white p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center">
            <FileText className="mr-2" size={24} />
            <div>
              <h2 className="text-xl font-bold">IME Timeline Analysis</h2>
              <p className="text-sm text-purple-200">Visualization of Patient Medical Events</p>
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <div className="flex items-center">
              <div className="w-8 h-8 bg-purple-500 rounded-full flex items-center justify-center text-white font-bold mr-2">
                DR
              </div>
              <div>
                <p className="text-sm font-medium">Dr. Thomas Anderson</p>
                <p className="text-xs text-purple-200">Independent Medical Examiner</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Patient Info Banner */}
      <AnimatePresence>
        {showPatientInfo && (
          <motion.div 
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="bg-blue-50 border-b border-blue-200"
          >
            <div className="p-4 flex justify-between items-center">
              <div className="flex items-start space-x-6">
                <div className="flex items-center">
                  <User size={20} className="text-blue-500 mr-2" />
                  <div>
                    <span className="text-sm text-gray-500">Patient:</span>
                    <h3 className="font-semibold">{patientName}</h3>
                  </div>
                </div>
                
                <div>
                  <span className="text-sm text-gray-500">DOB:</span>
                  <div className="font-medium">{patientDOB}</div>
                </div>
                
                <div>
                  <span className="text-sm text-gray-500">Patient ID:</span>
                  <div className="font-medium">{patientId}</div>
                </div>
                
                <div>
                  <span className="text-sm text-gray-500">Primary Diagnosis:</span>
                  <div className="font-medium">Type 2 Diabetes Mellitus with Complications</div>
                </div>
              </div>
              
              <button
                onClick={() => setShowPatientInfo(false)}
                className="text-blue-500 hover:text-blue-700"
              >
                <X size={18} />
              </button>
            </div>
            
            <div className="px-4 pb-4 flex space-x-6">
              <div className="flex-1">
                <h4 className="text-sm font-semibold text-blue-700 mb-1">Key Risk Factors:</h4>
                <div className="bg-white border border-blue-100 rounded p-2 text-sm">
                  <div className="grid grid-cols-2 gap-x-4 gap-y-1">
                    <div className="flex">
                      <span className="font-medium mr-2">Family History:</span>
                      <span>Positive for diabetes and hypertension</span>
                    </div>
                    <div className="flex">
                      <span className="font-medium mr-2">Smoking:</span>
                      <span>Never smoker</span>
                    </div>
                    <div className="flex">
                      <span className="font-medium mr-2">Alcohol:</span>
                      <span>Daily beer consumption</span>
                    </div>
                    <div className="flex">
                      <span className="font-medium mr-2">Ethnicity:</span>
                      <span>Hispanic/Latino</span>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="flex-1">
                <h4 className="text-sm font-semibold text-blue-700 mb-1">Latest Vitals:</h4>
                <div className="bg-white border border-blue-100 rounded p-2 text-sm">
                  <div className="grid grid-cols-2 gap-x-4 gap-y-1">
                    <div className="flex">
                      <span className="font-medium mr-2">HbA1c:</span>
                      <span className="text-amber-600 font-semibold">8.0%</span>
                    </div>
                    <div className="flex">
                      <span className="font-medium mr-2">BP:</span>
                      <span>144/76 mmHg</span>
                    </div>
                    <div className="flex">
                      <span className="font-medium mr-2">BMI (pre-event):</span>
                      <span>31.7 (Obese)</span>
                    </div>
                    <div className="flex">
                      <span className="font-medium mr-2">BMI (current):</span>
                      <span>28.4 (Overweight)</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      
      {/* Toolbar */}
      <div className="flex justify-between items-center bg-gray-100 p-3 border-b">
        <div className="flex space-x-2">
          <select 
            className="border border-gray-300 rounded-md text-sm p-1"
            value={filterType || ''}
            onChange={(e) => setFilterType(e.target.value || null)}
          >
            <option value="">All Events</option>
            <option value="stroke">Stroke Events</option>
            <option value="diabetes">Diabetes Events</option>
            <option value="complication">Complications</option>
            <option value="treatment">Treatments</option>
            <option value="general">General</option>
          </select>
          
          <button 
            className={`text-xs rounded px-3 py-1 flex items-center ${
              showCausalConnections 
                ? 'bg-blue-100 text-blue-700 border border-blue-200' 
                : 'bg-gray-100 text-gray-600 border border-gray-300'
            }`}
            onClick={() => setShowCausalConnections(!showCausalConnections)}
          >
            <ArrowRight size={12} className="mr-1" />
            {showCausalConnections ? 'Hide Causal Links' : 'Show Causal Links'}
          </button>
          
          <button
            onClick={() => setShowPatientInfo(!showPatientInfo)}
            className={`text-xs rounded px-3 py-1 flex items-center ${
              showPatientInfo 
                ? 'bg-blue-100 text-blue-700 border border-blue-200' 
                : 'bg-gray-100 text-gray-600 border border-gray-300'
            }`}
          >
            <User size={12} className="mr-1" />
            {showPatientInfo ? 'Hide Patient Banner' : 'Show Patient Banner'}
          </button>
          
          <button
            onClick={() => setTimelineLayout(timelineLayout === 'vertical' ? 'horizontal' : 'vertical')}
            className="text-xs rounded px-3 py-1 flex items-center bg-gray-100 text-gray-600 border border-gray-300 hover:bg-gray-200"
          >
            {timelineLayout === 'vertical' ? (
              <><PanelLeftOpen size={12} className="mr-1" /> Horizontal View</>
            ) : (
              <><PanelRightOpen size={12} className="mr-1" /> Vertical View</>
            )}
          </button>
        </div>
        
        <div>
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-1">
              <span className="w-3 h-3 bg-red-500 rounded-full"></span>
              <span className="text-xs text-gray-600">Stroke Events</span>
            </div>
            <div className="flex items-center space-x-1">
              <span className="w-3 h-3 bg-purple-500 rounded-full"></span>
              <span className="text-xs text-gray-600">Diabetes</span>
            </div>
            <div className="flex items-center space-x-1">
              <span className="w-3 h-3 bg-orange-500 rounded-full"></span>
              <span className="text-xs text-gray-600">Complications</span>
            </div>
            <div className="flex items-center space-x-1">
              <span className="w-3 h-3 bg-green-500 rounded-full"></span>
              <span className="text-xs text-gray-600">Treatments</span>
            </div>
            <div className="flex items-center space-x-1">
              <span className="w-3 h-3 bg-blue-500 rounded-full"></span>
              <span className="text-xs text-gray-600">General</span>
            </div>
          </div>
        </div>
      </div>
      
      {/* Timeline Content */}
      <div className={`p-6 ${timelineLayout === 'vertical' ? 'timeline-vertical' : 'timeline-horizontal overflow-x-auto'}`}>
        {/* Detailed View Modal */}
        <AnimatePresence>
          {detailsView && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center"
              onClick={closeDetailedView}
            >
              <motion.div
                initial={{ scale: 0.9 }}
                animate={{ scale: 1 }}
                exit={{ scale: 0.9 }}
                className="bg-white rounded-lg shadow-xl p-6 max-w-3xl w-full max-h-[80vh] overflow-auto"
                onClick={(e) => e.stopPropagation()}
              >
                {(() => {
                  const event = events.find(e => e.id === detailsView);
                  if (!event) return null;
                  
                  return (
                    <>
                      <div className="flex justify-between items-start mb-4">
                        <div>
                          <div className="flex items-center">
                            {getEventIcon(event.type)}
                            <h3 className="text-xl font-bold ml-2">{event.title}</h3>
                          </div>
                          <p className="text-gray-500 flex items-center mt-1">
                            <Calendar size={14} className="mr-1" />
                            {event.date} {formatAge(event.date)}
                          </p>
                        </div>
                        <button 
                          onClick={closeDetailedView} 
                          className="text-gray-400 hover:text-gray-600"
                        >
                          <X size={20} />
                        </button>
                      </div>
                      
                      <div className={`p-4 rounded-lg mb-4 ${getEventColor(event.type)}`}>
                        <p className="text-gray-800">{event.description}</p>
                      </div>
                      
                      {event.details && event.details.length > 0 && (
                        <div className="mb-6">
                          <h4 className="font-semibold text-gray-700 mb-2">Details:</h4>
                          <ul className="list-disc pl-5 space-y-1">
                            {event.details.map((detail, idx) => (
                              <li key={idx} className="text-gray-700">{detail}</li>
                            ))}
                          </ul>
                        </div>
                      )}
                      
                      {event.labValues && event.labValues.length > 0 && (
                        <div className="mb-6">
                          <h4 className="font-semibold text-gray-700 mb-2">Lab Values:</h4>
                          <div className="bg-gray-50 rounded-lg border border-gray-200 overflow-hidden">
                            <table className="min-w-full divide-y divide-gray-200">
                              <thead className="bg-gray-100">
                                <tr>
                                  <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Test</th>
                                  <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Value</th>
                                  <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Normal Range</th>
                                </tr>
                              </thead>
                              <tbody className="divide-y divide-gray-200">
                                {event.labValues.map((lab, idx) => (
                                  <tr key={idx}>
                                    <td className="px-4 py-2 whitespace-nowrap text-sm font-medium text-gray-900">{lab.name}</td>
                                    <td className={`px-4 py-2 whitespace-nowrap text-sm ${
                                      lab.normal && (
                                        lab.value.includes('High') || 
                                        Number(lab.value.split(' ')[0]) > Number(lab.normal.split('-')[1]?.split(' ')[0] || Infinity) ||
                                        Number(lab.value.split(' ')[0]) < Number(lab.normal.split('-')[0]?.split(' ')[0] || 0)
                                      ) ? 'text-red-600 font-semibold' : 'text-gray-500'
                                    }`}>
                                      {lab.value}
                                    </td>
                                    <td className="px-4 py-2 whitespace-nowrap text-sm text-gray-500">
                                      {lab.normal || 'N/A'}
                                    </td>
                                  </tr>
                                ))}
                              </tbody>
                            </table>
                          </div>
                        </div>
                      )}
                      
                      <div className="mb-6">
                        <h4 className="font-semibold text-gray-700 mb-2">Causal Connections:</h4>
                        
                        <div className="space-y-2">
                          {connections
                            .filter(conn => conn.from === event.id || conn.to === event.id)
                            .map((conn, idx) => {
                              const fromEvent = getEventById(conn.from);
                              const toEvent = getEventById(conn.to);
                              
                              if (!fromEvent || !toEvent) return null;
                              
                              return (
                                <div key={idx} className="bg-amber-50 border border-amber-200 rounded-lg p-3">
                                  <div className="flex items-start">
                                    <div className={`p-2 rounded-full ${
                                      fromEvent.type === 'stroke' ? 'bg-red-100' :
                                      fromEvent.type === 'diabetes' ? 'bg-purple-100' :
                                      fromEvent.type === 'complication' ? 'bg-orange-100' :
                                      fromEvent.type === 'treatment' ? 'bg-green-100' : 'bg-blue-100'
                                    } mr-3`}>
                                      {getEventIcon(fromEvent.type)}
                                    </div>
                                    
                                    <div className="flex-1">
                                      <div className="font-medium">{fromEvent.title} ({fromEvent.date})</div>
                                      <div className="text-sm text-gray-600 mt-1">{conn.description}</div>
                                    </div>
                                    
                                    <ArrowRight className="text-amber-400 mx-3 mt-2" size={20} />
                                    
                                    <div className={`p-2 rounded-full ${
                                      toEvent.type === 'stroke' ? 'bg-red-100' :
                                      toEvent.type === 'diabetes' ? 'bg-purple-100' :
                                      toEvent.type === 'complication' ? 'bg-orange-100' :
                                      toEvent.type === 'treatment' ? 'bg-green-100' : 'bg-blue-100'
                                    } mr-3`}>
                                      {getEventIcon(toEvent.type)}
                                    </div>
                                    
                                    <div className="flex-1">
                                      <div className="font-medium">{toEvent.title} ({toEvent.date})</div>
                                    </div>
                                  </div>
                                </div>
                              );
                            })}
                            
                          {!connections.some(conn => conn.from === event.id || conn.to === event.id) && (
                            <p className="text-gray-500 italic">No direct causal connections identified for this event.</p>
                          )}
                        </div>
                      </div>
                      
                      <div className="mt-6 pt-4 border-t border-gray-200">
                        <h4 className="font-semibold text-gray-700 mb-2">Clinical Assessment:</h4>
                        {event.type === 'stroke' ? (
                          <div className="bg-red-50 border-l-4 border-red-400 p-3 rounded">
                            <p className="text-gray-800">
                              This stroke event appears to have a strong causal relationship with the patient's poorly controlled diabetes. 
                              {event.id === '1' ? 
                                ' The early age of onset (45) indicates premature vascular damage likely from long-standing metabolic dysfunction.' :
                                ' The specific mechanism appears to be small vessel disease in the spinal vasculature, consistent with diabetic angiopathy. There was no evidence of larger vessel occlusion, dissection, or embolic source.'}
                            </p>
                          </div>
                        ) : event.type === 'diabetes' ? (
                          <div className="bg-purple-50 border-l-4 border-purple-400 p-3 rounded">
                            <p className="text-gray-800">
                              The patient demonstrates suboptimal diabetes control (HbA1c ~8%), which has been a persistent issue. Contributing factors include poor diet compliance, daily alcohol use, and limited physical activity. There is a strong family history component as well.
                            </p>
                          </div>
                        ) : event.type === 'complication' ? (
                          <div className="bg-orange-50 border-l-4 border-orange-400 p-3 rounded">
                            <p className="text-gray-800">
                              This complication demonstrates the cascade effect of vascular events in patients with diabetes. 
                              {event.id === '8' ? 
                                ' Neuropathic pain is a direct consequence of the spinal cord infarction, which itself was likely due to diabetic vascular disease.' :
                                ' The foot infection highlights the increased susceptibility to infection in diabetic patients, especially with compromised neurological status.'}
                            </p>
                          </div>
                        ) : event.type === 'treatment' ? (
                          <div className="bg-green-50 border-l-4 border-green-400 p-3 rounded">
                            <p className="text-gray-800">
                              The multidisciplinary approach to treatment addresses both the acute neurological consequences and the underlying metabolic disorder. Aggressive management of vascular risk factors (antiplatelet therapy, statin, improved glycemic control) is essential for preventing further events.
                            </p>
                          </div>
                        ) : (
                          <div className="bg-blue-50 border-l-4 border-blue-400 p-3 rounded">
                            <p className="text-gray-800">
                              The patient's long-term management will require coordinated care between multiple specialties, including endocrinology, neurology, rehabilitation medicine, urology, and podiatry. Focused attention on glycemic control, skin integrity, and prevention of further vascular events is critical.
                            </p>
                          </div>
                        )}
                      </div>
                    </>
                  );
                })()}
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
        
        {/* Timeline View */}
        <div className={`relative ${timelineLayout === 'horizontal' ? 'flex min-w-[1200px]' : ''}`}>
          {/* Timeline line */}
          <div className={`absolute ${
            timelineLayout === 'vertical' 
              ? 'top-0 bottom-0 left-16 w-0.5 bg-gray-300' 
              : 'left-0 right-0 top-12 h-0.5 bg-gray-300'
          }`}></div>
          
          {/* Timeline events */}
          <div className={`${timelineLayout === 'horizontal' ? 'flex' : 'space-y-8'}`}>
            {filteredEvents.map((event, index) => (
              <div 
                key={event.id} 
                className={`relative ${timelineLayout === 'horizontal' ? 'mx-10 min-w-[300px]' : 'ml-32'}`}
              >
                {/* Date marker */}
                <div className={`${
                  timelineLayout === 'vertical'
                    ? 'absolute left-[-90px] top-0'
                    : 'absolute top-[-35px]'
                }`}>
                  <div className={`flex items-center ${timelineLayout === 'vertical' ? 'flex-row' : 'flex-col'}`}>
                    <div className="text-sm font-medium text-gray-500">{event.date}</div>
                    {patientDOB && (
                      <div className="text-xs text-gray-400 ml-1">{formatAge(event.date)}</div>
                    )}
                  </div>
                </div>
                
                {/* Event dot */}
                <div className={`absolute ${
                  timelineLayout === 'vertical' 
                    ? 'left-[-16px] top-2' 
                    : 'top-[-16px] left-1/2 transform -translate-x-1/2'
                }`}>
                  <div 
                    className={`w-6 h-6 rounded-full flex items-center justify-center ${
                      event.type === 'stroke' ? 'bg-red-100 border-2 border-red-400' :
                      event.type === 'diabetes' ? 'bg-purple-100 border-2 border-purple-400' :
                      event.type === 'complication' ? 'bg-orange-100 border-2 border-orange-400' :
                      event.type === 'treatment' ? 'bg-green-100 border-2 border-green-400' :
                      'bg-blue-100 border-2 border-blue-400'
                    } ${
                      causationFocus === event.id ? 'ring-2 ring-yellow-400 ring-offset-2' : ''
                    }`}
                    onClick={() => handleSetCausationFocus(event.id)}
                  >
                    <div className="h-2 w-2 rounded-full bg-gray-600"></div>
                  </div>
                </div>
                
                {/* Event card */}
                <motion.div
                  className={`border rounded-lg shadow-sm overflow-hidden ${getEventColor(event.type)}`}
                  layoutId={`event-${event.id}`}
                  whileHover={{ y: -2, boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.1)" }}
                  animate={{ 
                    opacity: causationFocus === null || 
                              causationFocus === event.id || 
                              connections.some(c => 
                                (c.from === causationFocus && c.to === event.id) || 
                                (c.to === causationFocus && c.from === event.id)
                              ) ? 1 : 0.5 
                  }}
                >
                  {/* Event header */}
                  <div className="p-3 flex justify-between items-start">
                    <div className="flex-1">
                      <div className="flex items-center">
                        {getEventIcon(event.type)}
                        <h3 className="font-semibold ml-2">{event.title}</h3>
                      </div>
                      <p className="mt-1 text-sm text-gray-600">{event.description}</p>
                    </div>
                    
                    <div className="flex space-x-1">
                      <button
                        onClick={() => toggleEventExpanded(event.id)}
                        className={`p-1 rounded-full ${
                          event.expanded ? 'bg-gray-200' : 'bg-gray-100 hover:bg-gray-200'
                        }`}
                      >
                        {event.expanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                      </button>
                      <button
                        onClick={() => showDetailedView(event.id)}
                        className="p-1 rounded-full bg-gray-100 hover:bg-gray-200"
                      >
                        <PlusCircle size={16} />
                      </button>
                    </div>
                  </div>
                  
                  {/* Expanded content */}
                  <AnimatePresence>
                    {event.expanded && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        className="overflow-hidden"
                      >
                        <div className="border-t border-gray-200 p-3">
                          {event.details && event.details.length > 0 && (
                            <div className="mb-2">
                              <h4 className="text-xs font-semibold text-gray-500 uppercase mb-1">Details</h4>
                              <ul className="text-sm space-y-1">
                                {event.details.slice(0, 3).map((detail, idx) => (
                                  <li key={idx} className="flex items-start">
                                    <div className="text-gray-400 mr-1 mt-0.5">•</div>
                                    <div>{detail}</div>
                                  </li>
                                ))}
                                {event.details.length > 3 && (
                                  <li className="text-blue-500 text-xs cursor-pointer hover:underline" onClick={() => showDetailedView(event.id)}>
                                    + {event.details.length - 3} more details
                                  </li>
                                )}
                              </ul>
                            </div>
                          )}
                          
                          {event.labValues && event.labValues.length > 0 && (
                            <div>
                              <h4 className="text-xs font-semibold text-gray-500 uppercase mb-1">Lab Values</h4>
                              <div className="space-y-1 text-sm">
                                {event.labValues.map((lab, idx) => (
                                  <div key={idx} className="flex justify-between">
                                    <span className="text-gray-600">{lab.name}:</span>
                                    <span className={`font-medium ${
                                      lab.normal && (
                                        lab.value.includes('High') || 
                                        Number(lab.value.split(' ')[0]) > Number(lab.normal.split('-')[1]?.split(' ')[0] || Infinity) ||
                                        Number(lab.value.split(' ')[0]) < Number(lab.normal.split('-')[0]?.split(' ')[0] || 0)
                                      ) ? 'text-red-600' : 'text-gray-900'
                                    }`}>
                                      {lab.value}
                                    </span>
                                  </div>
                                ))}
                              </div>
                            </div>
                          )}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              </div>
            ))}
          </div>
          
          {/* Causal Connections */}
          {showCausalConnections && (
            <>
              {getRelevantConnections().map((connection, index) => {
                const fromEvent = events.find(e => e.id === connection.from);
                const toEvent = events.find(e => e.id === connection.to);
                
                if (!fromEvent || !toEvent) return null;
                
                // Only show connections between visible events
                if (
                  filterType && 
                  (fromEvent.type !== filterType && toEvent.type !== filterType)
                ) {
                  return null;
                }

                const fromIndex = filteredEvents.findIndex(e => e.id === connection.from);
                const toIndex = filteredEvents.findIndex(e => e.id === connection.to);
                
                // Skip connections between events not in filtered view
                if (fromIndex < 0 || toIndex < 0) return null;
                
                if (timelineLayout === 'vertical') {
                  return (
                    <motion.div
                      key={`${connection.from}-${connection.to}`}
                      className="absolute left-16 w-[calc(100%-130px)] pointer-events-none"
                      style={{
                        top: `${(fromIndex * 8 + 2)}rem`,
                        height: `${(toIndex - fromIndex) * 8}rem`
                      }}
                    >
                      <svg className="w-full h-full" style={{ overflow: 'visible' }}>
                        <defs>
                          <marker
                            id={`arrow-${index}`}
                            viewBox="0 0 10 10"
                            refX="5"
                            refY="5"
                            markerWidth="4"
                            markerHeight="4"
                            orient="auto-start-reverse"
                          >
                            <path d="M 0 0 L 10 5 L 0 10 z" fill="rgba(245, 158, 11, 0.6)" />
                          </marker>
                        </defs>
                        <path
                          d={`M 0,10 C 30,${((toIndex - fromIndex) * 8) / 2} 30,${
                            ((toIndex - fromIndex) * 8) / 2
                          } ${100},${(toIndex - fromIndex) * 8 - 10}`}
                          fill="none"
                          stroke="rgba(245, 158, 11, 0.6)"
                          strokeWidth="2"
                          strokeDasharray="4 2"
                          markerEnd={`url(#arrow-${index})`}
                        />
                        
                        <foreignObject 
                          x="40" 
                          y={`${((toIndex - fromIndex) * 8) / 2 - 15}`} 
                          width="200" 
                          height="30"
                        >
                          <div
                            xmlns="http://www.w3.org/1999/xhtml"
                            className="bg-amber-100 px-2 py-0.5 rounded text-xs font-medium text-amber-800 border border-amber-200 shadow-sm"
                          >
                            {connection.description}
                          </div>
                        </foreignObject>
                      </svg>
                    </motion.div>
                  );
                } else {
                  // Horizontal timeline connections
                  return (
                    <motion.div
                      key={`${connection.from}-${connection.to}`}
                      className="absolute top-12 h-24 pointer-events-none"
                      style={{
                        left: `${(fromIndex * 20 + 10)}rem`,
                        width: `${(toIndex - fromIndex) * 20}rem`
                      }}
                    >
                      <svg className="w-full h-full" style={{ overflow: 'visible' }}>
                        <defs>
                          <marker
                            id={`arrow-h-${index}`}
                            viewBox="0 0 10 10"
                            refX="5"
                            refY="5"
                            markerWidth="4"
                            markerHeight="4"
                            orient="auto-start-reverse"
                          >
                            <path d="M 0 0 L 10 5 L 0 10 z" fill="rgba(245, 158, 11, 0.6)" />
                          </marker>
                        </defs>
                        <path
                          d={`M 10,0 C ${((toIndex - fromIndex) * 20) / 2},30 ${
                            ((toIndex - fromIndex) * 20) / 2
                          },30 ${(toIndex - fromIndex) * 20 - 10},0`}
                          fill="none"
                          stroke="rgba(245, 158, 11, 0.6)"
                          strokeWidth="2"
                          strokeDasharray="4 2"
                          markerEnd={`url(#arrow-h-${index})`}
                        />
                        
                        <foreignObject 
                          x={`${((toIndex - fromIndex) * 20) / 2 - 100}`} 
                          y="30" 
                          width="200" 
                          height="30"
                        >
                          <div
                            xmlns="http://www.w3.org/1999/xhtml"
                            className="bg-amber-100 px-2 py-0.5 rounded text-xs font-medium text-amber-800 border border-amber-200 shadow-sm"
                          >
                            {connection.description}
                          </div>
                        </foreignObject>
                      </svg>
                    </motion.div>
                  );
                }
              })}
            </>
          )}
        </div>
      </div>

      {/* Footer with analysis summary */}
      <div className="bg-gray-50 border-t border-gray-200 p-4">
        <div className="flex justify-between items-center mb-2">
          <h3 className="text-sm font-semibold text-gray-700">Root Cause Analysis Summary</h3>
          <button className="text-purple-600 text-xs flex items-center">
            <FileText size={12} className="mr-1" />
            Export Analysis
          </button>
        </div>
        <div className="bg-white p-3 rounded-lg border border-gray-200 text-sm text-gray-700">
          <p className="mb-2">
            <span className="font-medium">Primary assessment:</span> Patient's long-standing, poorly controlled Type 2 Diabetes Mellitus (HbA1c ~8.0%) led to progressive small vessel disease, resulting in premature cerebrovascular and spinal vascular events (ischemic stroke at age 45 and spinal cord infarction at age 52).
          </p>
          <p>
            <span className="font-medium">Contributing factors:</span> Obesity (BMI 31.7), daily alcohol consumption, sedentary lifestyle, poor diet adherence, family history of diabetes, and Hispanic ethnicity (higher T2DM risk). Acute hyperglycemia (432 mg/dL) likely precipitated the spinal infarct event through prothrombotic effects.
          </p>
        </div>
      </div>
    </div>
  );
};

export default IMETimelineView;