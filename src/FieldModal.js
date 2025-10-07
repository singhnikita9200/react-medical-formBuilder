import React, { useState } from 'react';
import FieldRenderer from './FieldRenderer';


 // FieldModal Component
 // -----------------------------
 // A modal dialog that displays a field and allows users to interact
 // with nested field structures (e.g., parent-child options).
 // 
 // Props:
 // - field: The main field object to be rendered initially.
 // - onClose: Function to close the modal.
 // - onSelect: Callback invoked when a field is selected or a value is entered.

const FieldModal = ({ field, onClose, onSelect }) => {
  // console.log(onSelect);
  
  // Current field being displayed in the modal (may change when navigating nested fields)
  const [currentField, setCurrentField] = useState(field);

  // Stack to keep track of parent fields when drilling down into nested child fields
  const [nestedPath, setNestedPath] = useState([]);


   // Handles field selection events from FieldRenderer.
  // - If the selected field has nested child fields, it navigates deeper.
  // - Otherwise, it completes selection and closes the modal.
  // 
  // @param {Object} selectedField - The field currently selected
  // @param {string} value - The display text or value selected/entered
  // @param {Array} selectedChildren - List of selected child options (if any)
   // @param {Object} childWithNesting - Child field object if it has nested children
  
  const handleSelect = (selectedField, value, selectedChildren, childWithNesting) => {
    // Check if the selected option has further child levels
    if (childWithNesting?.HasChild && childWithNesting.Childs?.$values?.length > 0) {
      // Push current field to navigation path for backtracking
      setNestedPath(prev => [...prev, currentField]);
      // Move deeper into nested child field
      setCurrentField(childWithNesting);
    } else {
      // Final selection — trigger callback and close modal
      onSelect(field, value, field);
      onClose();
    }
  };

  
   // Handles back navigation in nested field hierarchy.
   // Pops the last field from the nested path stack to return to the previous level.
  
  const handleBack = () => {
    if (nestedPath.length === 0) return;

    // Clone the stack and remove the last visited field
    const newPath = [...nestedPath];
    const previous = newPath.pop();

    // Update the navigation stack and revert to the previous field
    setNestedPath(newPath);
    setCurrentField(previous);
  };

  return (
    <div className="modal-overlay">
      <div className="modal-container">
        {/* ---------- Modal Header ---------- */}
        <div className="modal-header">
          <div>
            {/* Display the field label and caption */}
            <h2 className="modal-title">{currentField.FieldLabel || currentField.FieldCaption}</h2>
            <p className="modal-subtitle">{currentField.DisplayCaption}</p>
          </div>
          {/* Close button to exit the modal */}
          <button onClick={onClose} className="modal-close-button">✕</button>
        </div>

        {/* ---------- Modal Body ---------- */}
        <div className="modal-body">
          {/* Render the field options or inputs dynamically */}
          <FieldRenderer field={currentField} onSelect={handleSelect} />
        </div>

        {/* ---------- Modal Footer ---------- */}
        {/* Show Back button only when navigating inside nested fields */}
        {/*nestedPath.length > 0 && (
          <div className="modal-footer">
            <button onClick={handleBack} className="modal-back-button">← Back</button>
          </div>
        )*/}
      </div>
    </div>
  );
};

export default FieldModal;
