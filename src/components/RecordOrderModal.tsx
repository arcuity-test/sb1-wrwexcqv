import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  X, 
  Search, 
  Plus, 
  Check, 
  AlertCircle, 
  FileText, 
  MapPin, 
  Building, 
  Phone, 
  Clock, 
  Calendar, 
  MailOpen,
  File,
  ChevronDown,
  Trash2,
  Tag,
  User,
  FileCheck
} from 'lucide-react';
import DatePicker from 'react-datepicker';
import "react-datepicker/dist/react-datepicker.css";

interface SmartyStreetsSuggestion {
  street_line: string;
  secondary: string;
  city: string;
  state: string;
  zipcode: string;
  entries: number;
}

interface SmartyStreetsResponse {
  suggestions: SmartyStreetsSuggestion[];
}

interface Facility {
  id: string;
  name: string;
  address: string;
  city: string;
  state: string;
  zip: string;
  phone: string;
  fax?: string;
  type: string;
  secondary?: string;
}

interface RecordOrderModalProps {
  isOpen: boolean;
  onClose: () => void;
  claimId: string;
  claimNumber: string;
  patientName: string;
  onOrderSubmit: (orderData: any) => void;
}

const RecordOrderModal: React.FC<RecordOrderModalProps> = ({ 
  isOpen, 
  onClose, 
  claimId, 
  claimNumber, 
  patientName,
  onOrderSubmit
}) => {
  // Order details
  const [orderType, setOrderType] = useState<string>("Record Retrieval");
  const [documentType, setDocumentType] = useState<string>("");
  const [facilityType, setFacilityType] = useState<string>("");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [searchResults, setSearchResults] = useState<Facility[]>([]);
  const [selectedFacilities, setSelectedFacilities] = useState<Facility[]>([]);
  const [isSearching, setIsSearching] = useState<boolean>(false);
  const [requestDate, setRequestDate] = useState<Date | null>(new Date());
  const [urgency, setUrgency] = useState<string>("Normal");
  const [specialInstructions, setSpecialInstructions] = useState<string>("");
  const [dateRangeStart, setDateRangeStart] = useState<Date | null>(null);
  const [dateRangeEnd, setDateRangeEnd] = useState<Date | null>(null);
  const [accountType, setAccountType] = useState<string>("");
  const [selectedAddress, setSelectedAddress] = useState<string | null>(null);
  
  // Dropdowns state
  const [showDocTypeDropdown, setShowDocTypeDropdown] = useState<boolean>(false);
  const [showFacilityTypeDropdown, setShowFacilityTypeDropdown] = useState<boolean>(false);
  const [showOrderTypeDropdown, setShowOrderTypeDropdown] = useState<boolean>(false);
  const [showUrgencyDropdown, setShowUrgencyDropdown] = useState<boolean>(false);
  const [showAccountTypeDropdown, setShowAccountTypeDropdown] = useState<boolean>(false);
  
  // Validation
  const [errors, setErrors] = useState<{[key: string]: string}>({});
  
  // Refs for dropdown handling
  const docTypeRef = useRef<HTMLDivElement>(null);
  const facilityTypeRef = useRef<HTMLDivElement>(null);
  const orderTypeRef = useRef<HTMLDivElement>(null);
  const urgencyRef = useRef<HTMLDivElement>(null);
  const accountTypeRef = useRef<HTMLDivElement>(null);

  // Document Types data from the provided image
  const documentTypes = [
    { id: "AVC", name: "Attendance and Voluntary (AVC)" },
    { id: "BFS", name: "Billing and Financial Statements (BFS)" },
    { id: "BIL", name: "Billing (BIL)" },
    { id: "CCF", name: "Case File (Not for Law Firms) (CCF)" },
    { id: "DIF", name: "Imaging/X-Ray/Radiology (Films) (DIF)" },
    { id: "DIR", name: "X-Ray/Radiology (Reports) (DIR)" },
    { id: "DMV", name: "DMV" },
    { id: "EDD", name: "EDD Records (EDD)" },
    { id: "EDU", name: "Educational (EDU)" },
    { id: "IHS", name: "IHSS Records (IHS)" },
    { id: "ICF", name: "Insurance Claim File (ICF)" },
    { id: "INS", name: "Insurance Records (INS)" },
    { id: "MED", name: "Medical (MED)" },
    { id: "MVA", name: "MVA Claim (MVA)" },
    { id: "OTH", name: "Other (only used with permission) (OTH)" },
    { id: "PHA", name: "Pharmacy (PHA)" },
    { id: "POL", name: "Police(POL)" },
    { id: "SSA", name: "Social Security/VA (SSA)" },
    { id: "UNI", name: "Union Records (UNI)" },
    { id: "WCA", name: "WCAB (WCA)" },
    { id: "WCC", name: "Work Comp Claim Records (WCC)" }
  ];

  // Account Types data from the provided image
  const accountTypes = [
    { id: "01", name: "Law Firm" },
    { id: "02", name: "Insurer" },
    { id: "03", name: "Government, Audit and Compliance Related Organizations (Not a party to the case)" },
    { id: "04", name: "In Pro Per (Self-Represented)" },
    { id: "05", name: "Other Copy Service" },
    { id: "06", name: "Employer" },
    { id: "07", name: "Court Reporter" },
    { id: "08", name: "Interpreters" },
    { id: "09", name: "Hospital or Medical Provider (Including Doctors, Labs, Imaging, Therapeutic and Rehabilitative Services)" },
    { id: "10", name: "Third Party Medical Review (Order placed by Physician or QME/IME Company for QME, IMR, IME, AME, PQME etc.)" },
    { id: "11", name: "Investigator" },
    { id: "12", name: "TPA or Claims Administrator" },
    { id: "13", name: "Bill Review (Invoice Review By Account)" },
    { id: "14", name: "Self Insured/ Self Administrated" },
    { id: "15", name: "JPA" },
    { id: "16", name: "Institute of Higher Learning or Educational Facility - Public or Private" },
    { id: "17", name: "Government or Military (Case Party)" },
    { id: "18", name: "Banking or Financial Institution" },
    { id: "19", name: "Private Business" },
    { id: "20", name: "Lien Claimant or Other Interested Party" },
    { id: "21", name: "ROI Company" },
    { id: "22", name: "Applicant_Claimant_Plaintiff" },
    { id: "23", name: "Employer_Insured_Defendant" },
    { id: "24", name: "Attorney Representing Applicant_Claimant_Plaintiff" },
    { id: "25", name: "Attorney Representing Employer_Insured_Defendant" },
    { id: "26", name: "Ombudsman" },
    { id: "27", name: "Not a Party" },
    { id: "28", name: "Registered Agent" }
  ];

  // Order Types
  const orderTypes = [
    "Record Retrieval",
    "Subpoena",
    "Authorization",
    "HIPAA Release",
    "Custom Request"
  ];

  // Facility Types
  const facilityTypes = [
    "Hospital",
    "Physician's Office",
    "Clinic",
    "Laboratory",
    "Imaging Center",
    "Pharmacy",
    "Physical Therapy",
    "Mental Health Provider",
    "Nursing Home/Long-term Care",
    "Rehabilitation Center",
    "Urgent Care",
    "Emergency Room",
    "Specialist Office",
    "Ambulatory Surgery Center",
    "Government Agency",
    "Insurance Provider",
    "Employer",
    "Educational Institution",
    "Other"
  ];

  // Urgency options
  const urgencyOptions = [
    "Normal",
    "Rush",
    "Super Rush",
    "Stat (24 hours)"
  ];

  // Function to search addresses using direct API call with the embedded key
  const searchAddresses = async (query: string) => {
    setIsSearching(true);
    
    try {
      // Use the embedded key directly
      const url = `https://us-autocomplete-pro.api.smartystreets.com/lookup?key=203937313163764596&search=${encodeURIComponent(query)}`;
      
      // For embedded key authentication, use the current origin as the referer
      // Now that *.local-credentialless.webcontainer-api.io is on the allowed list
      const response = await fetch(url, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          'Referer': window.location.origin
        }
      });
      
      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(`API error: ${response.status} - ${errorText}`);
      }
      
      const data = await response.json();
      
      // Map SmartyStreets suggestions to our Facility format
      const facilities: Facility[] = data.suggestions.map((suggestion: any, index: number) => {
        const facilityName = facilityType 
          ? `${facilityType} at ${suggestion.street_line}` 
          : `Facility at ${suggestion.street_line}`;
          
        // Build secondary string with entries info
        let secondaryDisplay = suggestion.secondary;
        if (suggestion.entries > 1) {
          secondaryDisplay = secondaryDisplay ? `${secondaryDisplay} (${suggestion.entries} entries)` : `(${suggestion.entries} entries)`;
        }
        
        return {
          id: `smarty-${index}-${Date.now()}`,
          name: facilityName,
          address: suggestion.street_line,
          city: suggestion.city,
          state: suggestion.state,
          zip: suggestion.zipcode,
          phone: '',
          type: facilityType || 'Other',
          secondary: secondaryDisplay
        };
      });
      
      setSearchResults(facilities);
    } catch (error) {
      console.error('Error searching addresses:', error);
      // Fallback to basic facilities if API fails
      fallbackSearch(query);
    } finally {
      setIsSearching(false);
    }
  };

  // Fallback search method if SmartyStreets fails
  const fallbackSearch = (query: string) => {
    // Basic fallback facilities
    const results: Facility[] = [
      {
        id: '1',
        name: 'Eisenhower Medical Center',
        address: '39000 Bob Hope Drive',
        city: 'Rancho Mirage',
        state: 'CA',
        zip: '92270',
        phone: '760-340-3911',
        fax: '760-773-1850',
        type: 'Hospital'
      },
      {
        id: '2',
        name: 'Desert Regional Medical Center',
        address: '1150 N Indian Canyon Dr',
        city: 'Palm Springs',
        state: 'CA',
        zip: '92262',
        phone: '760-323-6511',
        type: 'Hospital'
      },
      {
        id: '3',
        name: 'JFK Memorial Hospital',
        address: '47111 Monroe St',
        city: 'Indio',
        state: 'CA',
        zip: '92201',
        phone: '760-347-6191',
        type: 'Hospital'
      }
    ].filter(facility => 
      facility.name.toLowerCase().includes(query.toLowerCase()) ||
      facility.address.toLowerCase().includes(query.toLowerCase()) ||
      facility.city.toLowerCase().includes(query.toLowerCase()) ||
      facility.state.toLowerCase().includes(query.toLowerCase()) ||
      facility.zip.includes(query)
    );

    setSearchResults(results);
  };

  // Get secondary options from SmartyStreets when a multi-secondary address is selected
  const getSecondaryOptions = async (selected: string) => {
    setIsSearching(true);
    
    try {
      // Extract the base address from the selected string
      const baseAddress = selected.includes('(') 
        ? selected.substring(0, selected.indexOf('(')).trim()
        : selected;
      
      const url = `https://us-autocomplete-pro.api.smartystreets.com/lookup?key=203937313163764596&search=${encodeURIComponent(baseAddress)}&selected=${encodeURIComponent(selected)}`;
      
      const response = await fetch(url, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          'Referer': window.location.origin
        }
      });
      
      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(`API error: ${response.status} - ${errorText}`);
      }
      
      const data = await response.json();
      
      if (data.suggestions && data.suggestions.length > 0) {
        // Map secondaries to facilities
        const facilities: Facility[] = data.suggestions.map((suggestion: any, index: number) => {
          const facilityName = facilityType 
            ? `${facilityType} at ${suggestion.street_line}` 
            : `Facility at ${suggestion.street_line}`;
            
          return {
            id: `smarty-secondary-${index}-${Date.now()}`,
            name: facilityName,
            address: suggestion.street_line + (suggestion.secondary ? ` ${suggestion.secondary}` : ''),
            city: suggestion.city,
            state: suggestion.state,
            zip: suggestion.zipcode,
            phone: '',
            type: facilityType || 'Other'
          };
        });
        
        setSearchResults(facilities);
        
        // Set search query to base address
        setSearchQuery(baseAddress);
        setSelectedAddress(selected);
      }
    } catch (error) {
      console.error('Error getting secondary options:', error);
    } finally {
      setIsSearching(false);
    }
  };

  // Handle outside clicks for dropdowns
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (docTypeRef.current && !docTypeRef.current.contains(event.target as Node)) {
        setShowDocTypeDropdown(false);
      }
      if (facilityTypeRef.current && !facilityTypeRef.current.contains(event.target as Node)) {
        setShowFacilityTypeDropdown(false);
      }
      if (orderTypeRef.current && !orderTypeRef.current.contains(event.target as Node)) {
        setShowOrderTypeDropdown(false);
      }
      if (urgencyRef.current && !urgencyRef.current.contains(event.target as Node)) {
        setShowUrgencyDropdown(false);
      }
      if (accountTypeRef.current && !accountTypeRef.current.contains(event.target as Node)) {
        setShowAccountTypeDropdown(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  // Reset form when closing modal
  useEffect(() => {
    if (!isOpen) {
      setOrderType("Record Retrieval");
      setDocumentType("");
      setFacilityType("");
      setSearchQuery("");
      setSearchResults([]);
      setSelectedFacilities([]);
      setRequestDate(new Date());
      setUrgency("Normal");
      setSpecialInstructions("");
      setDateRangeStart(null);
      setDateRangeEnd(null);
      setAccountType("");
      setSelectedAddress(null);
      setErrors({});
    }
  }, [isOpen]);

  // Handle search input change
  const handleSearchInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const query = e.target.value;
    setSearchQuery(query);
    if (query.length >= 3) {
      searchAddresses(query);
    } else {
      setSearchResults([]);
    }
  };

  // Handle selecting a facility from search results
  const handleFacilitySelect = (facility: Facility) => {
    // Check if this is an address with multiple secondaries
    if (facility.secondary && facility.secondary.includes('entries')) {
      // Convert facility to selected format for SmartyStreets API
      const selected = `${facility.address} ${facility.secondary} ${facility.city} ${facility.state} ${facility.zip}`;
      getSecondaryOptions(selected);
    } else {
      addFacility(facility);
    }
  };

  // Add a facility to selected facilities
  const addFacility = (facility: Facility) => {
    if (!selectedFacilities.some(f => f.id === facility.id)) {
      setSelectedFacilities([...selectedFacilities, facility]);
      setSearchQuery("");
      setSearchResults([]);
    }
  };

  // Remove a facility from selected facilities
  const removeFacility = (facilityId: string) => {
    setSelectedFacilities(selectedFacilities.filter(f => f.id !== facilityId));
  };

  // Manual facility entry
  const addManualFacility = () => {
    const newFacility: Facility = {
      id: `manual-${Date.now()}`,
      name: facilityType ? `${facilityType}` : "New Facility",
      address: "Enter Address",
      city: "City",
      state: "State",
      zip: "Zip",
      phone: "Phone",
      type: facilityType || "Other"
    };
    setSelectedFacilities([...selectedFacilities, newFacility]);
  };

  // Update manual facility info
  const updateFacilityInfo = (id: string, field: keyof Facility, value: string) => {
    setSelectedFacilities(
      selectedFacilities.map(facility => 
        facility.id === id 
          ? { ...facility, [field]: value } 
          : facility
      )
    );
  };

  // Form validation
  const validateForm = () => {
    const newErrors: {[key: string]: string} = {};
    
    if (!documentType) {
      newErrors.documentType = "Document type is required";
    }
    
    if (!facilityType) {
      newErrors.facilityType = "Facility type is required";
    }
    
    if (selectedFacilities.length === 0) {
      newErrors.facilities = "At least one facility must be selected";
    }
    
    if (!accountType) {
      newErrors.accountType = "Account type is required";
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Submit order
  const submitOrder = () => {
    if (!validateForm()) {
      return;
    }
    
    const orderData = {
      claimId,
      claimNumber,
      patientName,
      orderType,
      documentType,
      facilityType,
      selectedFacilities,
      requestDate,
      urgency,
      specialInstructions,
      dateRangeStart,
      dateRangeEnd,
      accountType,
      orderDate: new Date(),
      status: "Pending"
    };
    
    onOrderSubmit(orderData);
    onClose();
  };

  // Get document type name by id
  const getDocumentTypeName = (id: string) => {
    const docType = documentTypes.find(dt => dt.id === id);
    return docType ? docType.name : id;
  };

  // Get account type name by id
  const getAccountTypeName = (id: string) => {
    const accType = accountTypes.find(at => at.id === id);
    return accType ? `${id} - ${accType.name}` : id;
  };

  // Format address for display
  const formatAddress = (facility: Facility) => {
    if (facility.secondary) {
      return `${facility.address} ${facility.secondary}`;
    }
    return facility.address;
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 bg-black bg-opacity-50 flex items-center justify-center overflow-y-auto"
        >
          <motion.div
            initial={{ scale: 0.9, y: 20 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.9, y: 20 }}
            className="bg-white rounded-lg shadow-xl w-full max-w-4xl my-8 mx-4 max-h-[90vh] flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="bg-blue-600 text-white px-6 py-4 rounded-t-lg flex items-center justify-between">
              <div className="flex items-center">
                <FileText className="mr-2" size={24} />
                <h2 className="text-xl font-semibold">Order Records</h2>
              </div>
              <button
                onClick={onClose}
                className="text-white p-1 hover:bg-blue-700 rounded-full transition-colors"
              >
                <X size={24} />
              </button>
            </div>

            {/* Modal Body */}
            <div className="flex-1 overflow-y-auto p-6">
              {/* Claim Information Section */}
              <div className="mb-6 bg-blue-50 p-4 rounded-lg border border-blue-200">
                <h3 className="text-lg font-medium text-blue-800 mb-2">Claim Information</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-gray-600">Claim Number:</p>
                    <p className="font-medium">{claimNumber}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Patient Name:</p>
                    <p className="font-medium">{patientName}</p>
                  </div>
                </div>
              </div>

              {/* Order Details Section */}
              <div className="mb-6">
                <h3 className="text-lg font-medium text-gray-800 mb-4">Order Details</h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Order Type Selection */}
                  <div ref={orderTypeRef}>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Order Type:
                    </label>
                    <div className="relative">
                      <div
                        className={`w-full p-2.5 border rounded-md flex justify-between items-center cursor-pointer ${
                          showOrderTypeDropdown ? 'border-blue-500 ring-1 ring-blue-500' : 'border-gray-300'
                        } ${errors.orderType ? 'border-red-500' : ''}`}
                        onClick={() => setShowOrderTypeDropdown(!showOrderTypeDropdown)}
                      >
                        <div className="flex items-center">
                          <MailOpen size={16} className="text-gray-500 mr-2" />
                          <span>{orderType || "Select Order Type"}</span>
                        </div>
                        <ChevronDown size={16} className="text-gray-500" />
                      </div>
                      
                      {showOrderTypeDropdown && (
                        <div className="absolute z-10 mt-1 w-full bg-white border border-gray-300 rounded-md shadow-lg max-h-60 overflow-auto">
                          {orderTypes.map((type, index) => (
                            <div
                              key={index}
                              className={`p-2 hover:bg-blue-50 cursor-pointer ${
                                orderType === type ? 'bg-blue-100' : ''
                              }`}
                              onClick={() => {
                                setOrderType(type);
                                setShowOrderTypeDropdown(false);
                              }}
                            >
                              {type}
                            </div>
                          ))}
                        </div>
                      )}
                      
                      {errors.orderType && (
                        <p className="mt-1 text-sm text-red-600">{errors.orderType}</p>
                      )}
                    </div>
                  </div>
                  
                  {/* Document Type Selection */}
                  <div ref={docTypeRef}>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Document Type:
                    </label>
                    <div className="relative">
                      <div
                        className={`w-full p-2.5 border rounded-md flex justify-between items-center cursor-pointer ${
                          showDocTypeDropdown ? 'border-blue-500 ring-1 ring-blue-500' : 'border-gray-300'
                        } ${errors.documentType ? 'border-red-500' : ''}`}
                        onClick={() => setShowDocTypeDropdown(!showDocTypeDropdown)}
                      >
                        <div className="flex items-center">
                          <File size={16} className="text-gray-500 mr-2" />
                          <span>{documentType ? getDocumentTypeName(documentType) : "Select Document Type"}</span>
                        </div>
                        <ChevronDown size={16} className="text-gray-500" />
                      </div>
                      
                      {showDocTypeDropdown && (
                        <div className="absolute z-10 mt-1 w-full bg-white border border-gray-300 rounded-md shadow-lg max-h-60 overflow-auto">
                          {documentTypes.map((type) => (
                            <div
                              key={type.id}
                              className={`p-2 hover:bg-blue-50 cursor-pointer ${
                                documentType === type.id ? 'bg-blue-100' : ''
                              }`}
                              onClick={() => {
                                setDocumentType(type.id);
                                setShowDocTypeDropdown(false);
                              }}
                            >
                              <div className="font-medium">{type.name}</div>
                              <div className="text-xs text-gray-500">{type.id}</div>
                            </div>
                          ))}
                        </div>
                      )}
                      
                      {errors.documentType && (
                        <p className="mt-1 text-sm text-red-600">{errors.documentType}</p>
                      )}
                    </div>
                  </div>
                  
                  {/* Facility Type Selection */}
                  <div ref={facilityTypeRef}>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Facility Type:
                    </label>
                    <div className="relative">
                      <div
                        className={`w-full p-2.5 border rounded-md flex justify-between items-center cursor-pointer ${
                          showFacilityTypeDropdown ? 'border-blue-500 ring-1 ring-blue-500' : 'border-gray-300'
                        } ${errors.facilityType ? 'border-red-500' : ''}`}
                        onClick={() => setShowFacilityTypeDropdown(!showFacilityTypeDropdown)}
                      >
                        <div className="flex items-center">
                          <Building size={16} className="text-gray-500 mr-2" />
                          <span>{facilityType || "Select Facility Type"}</span>
                        </div>
                        <ChevronDown size={16} className="text-gray-500" />
                      </div>
                      
                      {showFacilityTypeDropdown && (
                        <div className="absolute z-10 mt-1 w-full bg-white border border-gray-300 rounded-md shadow-lg max-h-60 overflow-auto">
                          {facilityTypes.map((type, index) => (
                            <div
                              key={index}
                              className={`p-2 hover:bg-blue-50 cursor-pointer ${
                                facilityType === type ? 'bg-blue-100' : ''
                              }`}
                              onClick={() => {
                                setFacilityType(type);
                                setShowFacilityTypeDropdown(false);
                              }}
                            >
                              {type}
                            </div>
                          ))}
                        </div>
                      )}
                      
                      {errors.facilityType && (
                        <p className="mt-1 text-sm text-red-600">{errors.facilityType}</p>
                      )}
                    </div>
                  </div>
                  
                  {/* Account Type Selection */}
                  <div ref={accountTypeRef}>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Account Type:
                    </label>
                    <div className="relative">
                      <div
                        className={`w-full p-2.5 border rounded-md flex justify-between items-center cursor-pointer ${
                          showAccountTypeDropdown ? 'border-blue-500 ring-1 ring-blue-500' : 'border-gray-300'
                        } ${errors.accountType ? 'border-red-500' : ''}`}
                        onClick={() => setShowAccountTypeDropdown(!showAccountTypeDropdown)}
                      >
                        <div className="flex items-center">
                          <User size={16} className="text-gray-500 mr-2" />
                          <span>{accountType ? getAccountTypeName(accountType) : "Select Account Type"}</span>
                        </div>
                        <ChevronDown size={16} className="text-gray-500" />
                      </div>
                      
                      {showAccountTypeDropdown && (
                        <div className="absolute z-10 mt-1 w-full bg-white border border-gray-300 rounded-md shadow-lg max-h-60 overflow-auto">
                          {accountTypes.map((type) => (
                            <div
                              key={type.id}
                              className={`p-2 hover:bg-blue-50 cursor-pointer ${
                                accountType === type.id ? 'bg-blue-100' : ''
                              }`}
                              onClick={() => {
                                setAccountType(type.id);
                                setShowAccountTypeDropdown(false);
                              }}
                            >
                              <div className="font-medium">{type.id} - {type.name}</div>
                            </div>
                          ))}
                        </div>
                      )}
                      
                      {errors.accountType && (
                        <p className="mt-1 text-sm text-red-600">{errors.accountType}</p>
                      )}
                    </div>
                  </div>
                  
                  {/* Request Date */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Request Date:
                    </label>
                    <DatePicker
                      selected={requestDate}
                      onChange={(date) => setRequestDate(date)}
                      className="w-full p-2.5 border border-gray-300 rounded-md"
                      dateFormat="MM/dd/yyyy"
                    />
                  </div>
                  
                  {/* Urgency Selection */}
                  <div ref={urgencyRef}>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Urgency:
                    </label>
                    <div className="relative">
                      <div
                        className={`w-full p-2.5 border rounded-md flex justify-between items-center cursor-pointer ${
                          showUrgencyDropdown ? 'border-blue-500 ring-1 ring-blue-500' : 'border-gray-300'
                        }`}
                        onClick={() => setShowUrgencyDropdown(!showUrgencyDropdown)}
                      >
                        <div className="flex items-center">
                          <AlertCircle size={16} className={`mr-2 ${
                            urgency === "Stat (24 hours)" ? "text-red-500" :
                            urgency === "Super Rush" ? "text-orange-500" :
                            urgency === "Rush" ? "text-yellow-500" :
                            "text-green-500"
                          }`} />
                          <span>{urgency}</span>
                        </div>
                        <ChevronDown size={16} className="text-gray-500" />
                      </div>
                      
                      {showUrgencyDropdown && (
                        <div className="absolute z-10 mt-1 w-full bg-white border border-gray-300 rounded-md shadow-lg">
                          {urgencyOptions.map((option, index) => (
                            <div
                              key={index}
                              className={`p-2 hover:bg-blue-50 cursor-pointer ${
                                urgency === option ? 'bg-blue-100' : ''
                              }`}
                              onClick={() => {
                                setUrgency(option);
                                setShowUrgencyDropdown(false);
                              }}
                            >
                              <div className="flex items-center">
                                <AlertCircle size={16} className={`mr-2 ${
                                  option === "Stat (24 hours)" ? "text-red-500" :
                                  option === "Super Rush" ? "text-orange-500" :
                                  option === "Rush" ? "text-yellow-500" :
                                  "text-green-500"
                                }`} />
                                {option}
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
                
                {/* Date Range Selection */}
                <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Date Range Start:
                    </label>
                    <DatePicker
                      selected={dateRangeStart}
                      onChange={(date) => setDateRangeStart(date)}
                      className="w-full p-2.5 border border-gray-300 rounded-md"
                      dateFormat="MM/dd/yyyy"
                      placeholderText="From Date"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Date Range End:
                    </label>
                    <DatePicker
                      selected={dateRangeEnd}
                      onChange={(date) => setDateRangeEnd(date)}
                      className="w-full p-2.5 border border-gray-300 rounded-md"
                      dateFormat="MM/dd/yyyy"
                      placeholderText="To Date"
                      minDate={dateRangeStart}
                    />
                  </div>
                </div>
                
                {/* Special Instructions */}
                <div className="mt-4">
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Special Instructions:
                  </label>
                  <textarea
                    value={specialInstructions}
                    onChange={(e) => setSpecialInstructions(e.target.value)}
                    className="w-full p-2.5 border border-gray-300 rounded-md"
                    rows={3}
                    placeholder="Enter any special instructions for this order"
                  />
                </div>
              </div>

              {/* Facility Search Section */}
              <div className="mb-6">
                <h3 className="text-lg font-medium text-gray-800 mb-2">Facility Address Search</h3>
                <div className="text-xs text-blue-600 mb-3 flex items-center">
                  <MapPin size={12} className="mr-1" />
                  Powered by SmartyStreets for verified address lookup
                </div>
                
                <div className="relative">
                  <input
                    type="text"
                    placeholder="Start typing address to search (e.g. 123 Main St)..."
                    value={searchQuery}
                    onChange={handleSearchInputChange}
                    className={`w-full p-2.5 pl-10 border rounded-md ${errors.facilities ? 'border-red-500' : 'border-gray-300'}`}
                  />
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Search size={16} className="text-gray-400" />
                  </div>
                </div>
                
                {errors.facilities && (
                  <p className="mt-1 text-sm text-red-600">{errors.facilities}</p>
                )}
                
                {/* Search Results */}
                {searchQuery.length >= 3 && (
                  <div className="mt-3 border border-gray-200 rounded-md shadow-sm">
                    {isSearching ? (
                      <div className="p-4 text-center">
                        <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-blue-600 mx-auto"></div>
                        <p className="mt-2 text-sm text-gray-600">Searching addresses...</p>
                      </div>
                    ) : searchResults.length > 0 ? (
                      <div className="max-h-60 overflow-y-auto">
                        {searchResults.map((facility) => (
                          <div
                            key={facility.id}
                            className="p-3 border-b last:border-b-0 hover:bg-blue-50 cursor-pointer"
                            onClick={() => handleFacilitySelect(facility)}
                          >
                            <div className="flex justify-between">
                              <div>
                                <p className="font-medium">{formatAddress(facility)}</p>
                                <p className="text-sm text-gray-600">
                                  {facility.city}, {facility.state} {facility.zip}
                                </p>
                                {facility.phone && (
                                  <p className="text-xs text-gray-500">{facility.phone}</p>
                                )}
                                {facility.secondary && facility.secondary.includes('entries') && (
                                  <p className="text-xs text-blue-600">
                                    <span className="inline-flex items-center bg-blue-100 px-2 py-0.5 rounded-full">
                                      <ChevronDown size={10} className="mr-1" />
                                      Click to see all units
                                    </span>
                                  </p>
                                )}
                              </div>
                              <button
                                className="bg-blue-100 text-blue-600 rounded-full p-1 mt-1"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  addFacility(facility);
                                }}
                              >
                                <Plus size={16} />
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="p-4 text-center">
                        <p className="text-sm text-gray-600">No addresses found. Try different search terms or add manually.</p>
                        <button
                          className="mt-2 text-blue-600 text-sm hover:underline flex items-center justify-center mx-auto"
                          onClick={addManualFacility}
                        >
                          <Plus size={14} className="mr-1" />
                          Add Facility Manually
                        </button>
                      </div>
                    )}
                  </div>
                )}
                
                {/* Add Manually Button */}
                <div className="mt-2 flex justify-end">
                  <button
                    className="text-blue-600 text-sm hover:underline flex items-center"
                    onClick={addManualFacility}
                  >
                    <Plus size={14} className="mr-1" />
                    Add Facility Manually
                  </button>
                </div>
              </div>

              {/* Selected Facilities Section */}
              {selectedFacilities.length > 0 && (
                <div className="mb-6">
                  <h3 className="text-lg font-medium text-gray-800 mb-4">Selected Facilities</h3>
                  
                  <div className="space-y-4">
                    {selectedFacilities.map((facility) => (
                      <div
                        key={facility.id}
                        className="border rounded-md p-4 bg-white shadow-sm relative"
                      >
                        <button
                          className="absolute right-2 top-2 text-gray-400 hover:text-red-500"
                          onClick={() => removeFacility(facility.id)}
                        >
                          <X size={16} />
                        </button>
                        
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div>
                            <label className="block text-xs font-medium text-gray-500 mb-1">Facility Name:</label>
                            <input
                              type="text"
                              value={facility.name}
                              onChange={(e) => updateFacilityInfo(facility.id, 'name', e.target.value)}
                              className="w-full p-2 border border-gray-300 rounded"
                            />
                          </div>
                          <div>
                            <label className="block text-xs font-medium text-gray-500 mb-1">Phone Number:</label>
                            <input
                              type="text"
                              value={facility.phone}
                              onChange={(e) => updateFacilityInfo(facility.id, 'phone', e.target.value)}
                              className="w-full p-2 border border-gray-300 rounded"
                            />
                          </div>
                          <div className="md:col-span-2">
                            <label className="block text-xs font-medium text-gray-500 mb-1">Address:</label>
                            <input
                              type="text"
                              value={facility.address}
                              onChange={(e) => updateFacilityInfo(facility.id, 'address', e.target.value)}
                              className="w-full p-2 border border-gray-300 rounded"
                            />
                          </div>
                          <div>
                            <label className="block text-xs font-medium text-gray-500 mb-1">City:</label>
                            <input
                              type="text"
                              value={facility.city}
                              onChange={(e) => updateFacilityInfo(facility.id, 'city', e.target.value)}
                              className="w-full p-2 border border-gray-300 rounded"
                            />
                          </div>
                          <div className="grid grid-cols-2 gap-2">
                            <div>
                              <label className="block text-xs font-medium text-gray-500 mb-1">State:</label>
                              <input
                                type="text"
                                value={facility.state}
                                onChange={(e) => updateFacilityInfo(facility.id, 'state', e.target.value)}
                                className="w-full p-2 border border-gray-300 rounded"
                              />
                            </div>
                            <div>
                              <label className="block text-xs font-medium text-gray-500 mb-1">ZIP:</label>
                              <input
                                type="text"
                                value={facility.zip}
                                onChange={(e) => updateFacilityInfo(facility.id, 'zip', e.target.value)}
                                className="w-full p-2 border border-gray-300 rounded"
                              />
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Modal Footer */}
            <div className="bg-gray-50 px-6 py-4 rounded-b-lg flex justify-between items-center border-t">
              <div className="text-gray-500 text-sm">
                {selectedFacilities.length > 0 ? (
                  <span>{selectedFacilities.length} {selectedFacilities.length === 1 ? 'facility' : 'facilities'} selected</span>
                ) : (
                  <span>No facilities selected</span>
                )}
              </div>
              <div className="flex space-x-3">
                <button
                  onClick={onClose}
                  className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-100"
                >
                  Cancel
                </button>
                <button
                  onClick={submitOrder}
                  className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
                >
                  Submit Order
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default RecordOrderModal;