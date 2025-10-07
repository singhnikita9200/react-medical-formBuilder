import React from 'react';

const InteractiveParagraph = ({ data, selectedValues, handleFieldClick }) => {
  
  if (!data?.Fields?.$values) return null;

  const elements = [];

  data.Fields.$values.forEach(field => {
    // Start text
    if (field.StartText) {
      elements.push(
        <span key={`start-${field.FieldId}`} className="paragraph-text">
          {field.StartText}{' '}
        </span>
      );
    }

    // Field value button
    const selectedValue = selectedValues[field.FieldId];
    const displayText = selectedValue || field.DefaultText || `[${field.FieldCaption}]`;
   
     
    elements.push(
      <button
        key={`field-${field.FieldId}`}
        onClick={() => handleFieldClick(field)}
        className={`paragraph-field-button ${selectedValue ? 'paragraph-field-selected' : ''}`}
      >
        {displayText}
      </button>
    );

    elements.push(<span key={`space-${field.FieldId}`}> </span>);

    // End text
    if (field.EndText) {
      elements.push(
        <span key={`end-${field.FieldId}`} className="paragraph-text">
          {field.EndText}{' '}
        </span>
      );
    }
  });

  return <>{elements}</>;
};

export default InteractiveParagraph;
