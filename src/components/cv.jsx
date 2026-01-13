import React, { useState } from 'react';
import { User, Briefcase, GraduationCap, Award, FileText } from 'lucide-react';
import Header from './header';

export default function CVBuilder() {
  // Individual states for each field
  const [name, setName] = useState("John Doe");
  
  // Print function - prints only CV preview
  const handlePrint = () => {
    window.print();
  };
  const [email, setEmail] = useState("john.doe@example.com");
  const [phone, setPhone] = useState("+1 234 567 8900");
  const [address, setAddress] = useState("New York, USA");
  const [summary, setSummary] = useState("Experienced software developer with 5+ years of expertise in building scalable web applications. Passionate about clean code and modern development practices.");
  const [jobTitle, setJobTitle] = useState("Senior Developer");
  const [company, setCompany] = useState("Tech Company Inc.");
  const [startDate, setStartDate] = useState("Jan 2020");
  const [endDate, setEndDate] = useState("Present");
  const [jobDescription, setJobDescription] = useState("Led development of multiple high-impact projects, mentored junior developers, and implemented best practices across the team.");
  const [degree, setDegree] = useState("Bachelor of Science in Computer Science");
  const [institution, setInstitution] = useState("University of Technology");
  const [eduStartYear, setEduStartYear] = useState("2016");
  const [eduEndYear, setEduEndYear] = useState("2020");
  const [skills, setSkills] = useState("JavaScript, React, Node.js, Python, SQL");

  // Individual handler functions for each field
  const handleNameChange = (e) => {
    setName(e.target.value);
  };

  const handleEmailChange = (e) => {
    setEmail(e.target.value);
  };

  const handlePhoneChange = (e) => {
    setPhone(e.target.value);
  };

  const handleAddressChange = (e) => {
    setAddress(e.target.value);
  };

  const handleSummaryChange = (e) => {
    setSummary(e.target.value);
  };

  const handleJobTitleChange = (e) => {
    setJobTitle(e.target.value);
  };

  const handleCompanyChange = (e) => {
    setCompany(e.target.value);
  };

  const handleStartDateChange = (e) => {
    setStartDate(e.target.value);
  };

  const handleEndDateChange = (e) => {
    setEndDate(e.target.value);
  };

  const handleJobDescriptionChange = (e) => {
    setJobDescription(e.target.value);
  };

  const handleDegreeChange = (e) => {
    setDegree(e.target.value);
  };

  const handleInstitutionChange = (e) => {
    setInstitution(e.target.value);
  };

  const handleEduStartYearChange = (e) => {
    setEduStartYear(e.target.value);
  };

  const handleEduEndYearChange = (e) => {
    setEduEndYear(e.target.value);
  };

  const handleSkillsChange = (e) => {
    setSkills(e.target.value);
  };

  // Convert skills string to array for display
  const skillsArray = skills
    .split(',')
    .map(skill => skill.trim())
    .filter(skill => skill.length > 0);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Print Styles - Hide everything except CV preview when printing */}
      <style>{`
        @media print {
          body * {
            visibility: hidden;
          }
          #cv-preview, #cv-preview * {
            visibility: visible;
          }
          #cv-preview {
            position: absolute;
            left: 0;
            top: 0;
            width: 100%;
            background: white;
            box-shadow: none;
            padding: 20px;
          }
          .no-print {
            display: none !important;
          }
        }
      `}</style>
      
      {/* Header */}
      <Header />

      {/* Main Content - Two Column Layout */}
      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          
          {/* Left Side - Form */}
          <div className="bg-white rounded-lg shadow-lg p-6 h-fit">
            <h2 className="text-2xl font-semibold text-gray-800 mb-6">Your Information</h2>
            
            {/* Personal Details Section */}
            <div className="mb-8">
              <div className="flex items-center gap-2 mb-4">
                <User className="text-indigo-600" size={20} />
                <h3 className="text-lg font-semibold text-gray-700">Personal Details</h3>
              </div>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                  <input 
                    type="text" 
                    value={name}
                    onChange={handleNameChange}
                    placeholder="John Doe" 
                    className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-indigo-500 focus:border-transparent" 
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                  <input 
                    type="email" 
                    value={email}
                    onChange={handleEmailChange}
                    placeholder="john.doe@example.com" 
                    className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-indigo-500 focus:border-transparent" 
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Phone</label>
                  <input 
                    type="tel" 
                    value={phone}
                    onChange={handlePhoneChange}
                    placeholder="+1 234 567 8900" 
                    className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-indigo-500 focus:border-transparent" 
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Address</label>
                  <input 
                    type="text" 
                    value={address}
                    onChange={handleAddressChange}
                    placeholder="City, Country" 
                    className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-indigo-500 focus:border-transparent" 
                  />
                </div>
              </div>
            </div>

            {/* Professional Summary */}
            <div className="mb-8">
              <div className="flex items-center gap-2 mb-4">
                <FileText className="text-indigo-600" size={20} />
                <h3 className="text-lg font-semibold text-gray-700">Professional Summary</h3>
              </div>
              <textarea 
                value={summary}
                onChange={handleSummaryChange}
                placeholder="Write a brief summary about yourself..." 
                rows="4" 
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              ></textarea>
            </div>

            {/* Work Experience */}
            <div className="mb-8">
              <div className="flex items-center gap-2 mb-4">
                <Briefcase className="text-indigo-600" size={20} />
                <h3 className="text-lg font-semibold text-gray-700">Work Experience</h3>
              </div>
              <div className="space-y-4 p-4 bg-gray-50 rounded-md">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Job Title</label>
                  <input 
                    type="text" 
                    value={jobTitle}
                    onChange={handleJobTitleChange}
                    placeholder="Senior Developer" 
                    className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-indigo-500 focus:border-transparent" 
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Company</label>
                  <input 
                    type="text" 
                    value={company}
                    onChange={handleCompanyChange}
                    placeholder="Tech Company Inc." 
                    className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-indigo-500 focus:border-transparent" 
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Start Date</label>
                    <input 
                      type="text" 
                      value={startDate}
                      onChange={handleStartDateChange}
                      placeholder="Jan 2020" 
                      className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-indigo-500 focus:border-transparent" 
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">End Date</label>
                    <input 
                      type="text" 
                      value={endDate}
                      onChange={handleEndDateChange}
                      placeholder="Present" 
                      className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-indigo-500 focus:border-transparent" 
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                  <textarea 
                    value={jobDescription}
                    onChange={handleJobDescriptionChange}
                    placeholder="Describe your responsibilities..." 
                    rows="3" 
                    className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                  ></textarea>
                </div>
              </div>
            </div>

            {/* Education */}
            <div className="mb-8">
              <div className="flex items-center gap-2 mb-4">
                <GraduationCap className="text-indigo-600" size={20} />
                <h3 className="text-lg font-semibold text-gray-700">Education</h3>
              </div>
              <div className="space-y-4 p-4 bg-gray-50 rounded-md">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Degree</label>
                  <input 
                    type="text" 
                    value={degree}
                    onChange={handleDegreeChange}
                    placeholder="Bachelor of Science" 
                    className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-indigo-500 focus:border-transparent" 
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Institution</label>
                  <input 
                    type="text" 
                    value={institution}
                    onChange={handleInstitutionChange}
                    placeholder="University Name" 
                    className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-indigo-500 focus:border-transparent" 
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Start Year</label>
                    <input 
                      type="text" 
                      value={eduStartYear}
                      onChange={handleEduStartYearChange}
                      placeholder="2016" 
                      className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-indigo-500 focus:border-transparent" 
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">End Year</label>
                    <input 
                      type="text" 
                      value={eduEndYear}
                      onChange={handleEduEndYearChange}
                      placeholder="2020" 
                      className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-indigo-500 focus:border-transparent" 
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Skills */}
            <div className="mb-6">
              <div className="flex items-center gap-2 mb-4">
                <Award className="text-indigo-600" size={20} />
                <h3 className="text-lg font-semibold text-gray-700">Skills</h3>
              </div>
              <textarea 
                value={skills}
                onChange={handleSkillsChange}
                placeholder="Enter your skills separated by commas (e.g., JavaScript, React, Node.js)" 
                rows="3" 
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              ></textarea>
            </div>
          </div>

          {/* Right Side - CV Preview */}
          <div id="cv-preview" className="bg-white rounded-lg shadow-lg p-8 h-fit sticky top-8">
            {/* Save Button */}
            <div className="flex justify-end mb-4 no-print">
              <button 
                onClick={handlePrint}
                className="px-6 py-2 cursor-pointer bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors font-medium shadow-md"
              >
                Save CV
              </button>
            </div>
            <div className="border-l-4 border-indigo-600 pl-6">
              {/* Header */}
              <div className="mb-6">
                <h2 className="text-3xl font-bold text-gray-900">{name || "Your Name"}</h2>
                <p className="text-gray-600 mt-1">
                  {email || "your.email@example.com"} 
                  {phone && ` | ${phone}`}
                </p>
                {address && <p className="text-gray-600">{address}</p>}
              </div>

              {/* Professional Summary */}
              {summary && (
                <div className="mb-6">
                  <h3 className="text-lg font-semibold text-indigo-600 mb-2 uppercase tracking-wide">Professional Summary</h3>
                  <div className="h-px bg-gray-300 mb-3"></div>
                  <p className="text-gray-700 text-sm leading-relaxed">
                    {summary}
                  </p>
                </div>
              )}

              {/* Work Experience */}
              {(jobTitle || company) && (
                <div className="mb-6">
                  <h3 className="text-lg font-semibold text-indigo-600 mb-2 uppercase tracking-wide">Work Experience</h3>
                  <div className="h-px bg-gray-300 mb-3"></div>
                  <div className="mb-4">
                    <div className="flex justify-between items-start mb-1">
                      <h4 className="font-semibold text-gray-900">{jobTitle || "Job Title"}</h4>
                      <span className="text-sm text-gray-600">
                        {startDate || "Start"} - {endDate || "End"}
                      </span>
                    </div>
                    {company && <p className="text-sm text-gray-600 mb-2">{company}</p>}
                    {jobDescription && (
                      <p className="text-sm text-gray-700 leading-relaxed">
                        {jobDescription}
                      </p>
                    )}
                  </div>
                </div>
              )}

              {/* Education */}
              {(degree || institution) && (
                <div className="mb-6">
                  <h3 className="text-lg font-semibold text-indigo-600 mb-2 uppercase tracking-wide">Education</h3>
                  <div className="h-px bg-gray-300 mb-3"></div>
                  <div>
                    <div className="flex justify-between items-start mb-1">
                      <h4 className="font-semibold text-gray-900">{degree || "Degree"}</h4>
                      <span className="text-sm text-gray-600">
                        {eduStartYear || "Start"} - {eduEndYear || "End"}
                      </span>
                    </div>
                    {institution && <p className="text-sm text-gray-600">{institution}</p>}
                  </div>
                </div>
              )}

              {/* Skills */}
              {skillsArray.length > 0 && (
                <div>
                  <h3 className="text-lg font-semibold text-indigo-600 mb-2 uppercase tracking-wide">Skills</h3>
                  <div className="h-px bg-gray-300 mb-3"></div>
                  <div className="flex flex-wrap gap-2">
                    {skillsArray.map((skill, index) => (
                      <span key={index} className="px-3 py-1 bg-indigo-100 text-indigo-700 rounded-full text-sm">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}