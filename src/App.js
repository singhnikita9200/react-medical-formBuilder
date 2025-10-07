import React, { useState, useEffect } from 'react';
import './App.css';
import FieldModal from './FieldModal';
import InteractiveParagraph from './InteractiveParagraph';

export default function App() {
  //  State to store the fetched form data
  const [data, setData] = useState(null);

  //  State to manage loading indicator
  const [loading, setLoading] = useState(true);

  //  State to handle fetch errors
  const [error, setError] = useState(null);

  //  State to store selected values for fields
  // Structure: { [FieldId]: value }
  const [selectedValues, setSelectedValues] = useState({});

  //  State to track which field modal is currently open
  const [activeField, setActiveField] = useState(null);

  //  useEffect to fetch form data once when the component mounts
  useEffect(() => { fetchData(); }, []);

  //  Function to fetch form data from external JSON
  const fetchData = async () => {
    try {
      const response = await fetch('http://assessment-json.s3-website-us-east-1.amazonaws.com/data.json');
      const jsonData = await response.json();

      // Save the fetched result to state
      setData(jsonData.Result);

      // Disable loading spinner
      setLoading(false);
    } catch (err) {
      // Handle fetch errors
      setError('Failed to load data');
      setLoading(false);
    }
  };

  //  Function to handle clicks on fields in the paragraph
  // Opens the modal for editing
  const handleFieldClick = field => setActiveField(field);

  //  Function to handle field selection from the FieldModal
  // Updates the selectedValues state
  const handleFieldSelect = (field, value, parentField = null) => {
    setSelectedValues(prev => ({
      ...prev,
      // If parentField exists, use its FieldId; otherwise use current field's FieldId
      [parentField?.FieldId || field.FieldId]: value
    }));
  };

  //  Show loading spinner while data is being fetched
  if (loading) return (
    <div className="app-loading-container">
      <div className="spinner"></div>
      <p>Loading...</p>
    </div>
  );

  //  Show error message if fetch fails
  if (error) return (
    <div className="app-error-container">
      <div className="error-card">
        <p>Error: {error}</p>
      </div>
    </div>
  );

  //  Main app UI
  return (
    <div className="app-container">
      <div className="app-card">
        <h1 className="app-title">Medical Form Builder</h1>
        
        {/*  Report section showing interactive paragraph */}
        <div className="report-card">
          <h2 className="report-title">Patient Report</h2>
          <p className="report-paragraph">
            <InteractiveParagraph 
              data={data} 
              selectedValues={selectedValues} 
              handleFieldClick={handleFieldClick} 
            />
          </p>
        </div>

        {/*  Instructional text */}
        <div className="info-text">
          <p>Click on the underlined text to edit values</p>
        </div>
      </div>

      {/*  Conditionally render FieldModal if a field is active */}
      {activeField && 
        <FieldModal 
          field={activeField} 
          onClose={() => setActiveField(null)} 
          onSelect={handleFieldSelect} 
        />
      }
    </div>
  );
}
