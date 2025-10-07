import React, { useState } from 'react';

export const FIELD_TYPES = {
  TEXT: '1',
  LIST: '2',
  OPTION: '3',
  NUMBER: '4',
  DATE: '5',
  TIME: '6',
  BOOLEAN: '7',
  SEQUENTIAL: '8',
  INPUT: '9'
};

const FieldRenderer = ({ field, onSelect }) => {
  console.log(field);
  
  const [inputValue, setInputValue] = useState('');
  const [selectedChild, setSelectedChild] = useState(null);
 const [cachedValue, setCachedValue] = useState('');

// Handle option or list click
const handleOptionClick = (child) => {
  setSelectedChild(child);

  // Build the current part of text
  const currentText = `${field.StartText || ''} ${child.DisplayCaption || ''} ${field.EndText || ''}`.trim();
  console.log('currentText',currentText);
  
  // If the child has further nested children
  if (child.HasChild && child.Childs?.$values?.length > 0) {
    // Append current selection to cachedValue but don’t finalize yet
    setCachedValue(prev => (prev ? child.DisplayCaption  + ' ' + prev : child.DisplayCaption));
  console.log(cachedValue , child.DisplayCaption);
    // Notify parent temporarily if needed (optional)
    onSelect(field, cachedValue + ' ' + child.DisplayCaption, [child], child);
  } else {
    // Leaf node: append current child and return final value
    const finalText = cachedValue ? `${child.DisplayCaption} ${cachedValue}` : child.DisplayCaption;
     console.log(finalText);
     console.log(field.EndText);
     
    // Clear cachedValue if you want to reset after submission
    setCachedValue('');

    // Return the final concatenated paragraph
    onSelect(field, `${''} ${finalText} ${''}`.trim(), [child]);
  }
};
  // Handle input/number submit
  const handleSubmit = () => {
    if (!inputValue.trim()) return;
    const text = `${field.StartText || ''} ${inputValue} ${field.EndText || ''}`.trim();
    console.log(text);
    
    onSelect(field, text, null);
    setInputValue('');
  };

  // Handle nested child returning its value
  const handleNestedSelect = (childField, childText) => {
    const text = `${field.StartText || ''} ${selectedChild?.DisplayCaption || ''} ${childText} ${field.EndText || ''}`.trim();
    console.log(text);
    
    onSelect(field, text, [selectedChild, childField]);
  };

  // Base case: no children & not input/number
  if (
    field.TypeId !== FIELD_TYPES.INPUT &&
    field.TypeId !== FIELD_TYPES.NUMBER &&
    (!field.Childs?.$values || field.Childs.$values.length === 0)
  ) {
    return <div className="field-no-options">No options available</div>;
  }

  // Render based on type
  switch (field.TypeId) {
    case FIELD_TYPES.TEXT:
    case FIELD_TYPES.LIST:
    case FIELD_TYPES.OPTION:
    case FIELD_TYPES.SEQUENTIAL:
      return (
        <div className="field-options">
          {field.Childs.$values.map(child => (
            <div key={child.FieldId} className="nested-field-block">
              <button
                onClick={() => handleOptionClick(child)}
                className={`field-option-button ${selectedChild?.FieldId === child.FieldId ? 'selected' : ''}`}
              >
                {child.DisplayCaption || child.FieldCaption}
              </button>

              {/* Render nested fields recursively */}
              {selectedChild?.FieldId === child.FieldId &&
                child.HasChild &&
                child.Childs?.$values?.length > 0 && (
                  <div className="nested-child">
                    {child.Childs.$values.map(nested => (
                      <FieldRenderer
                        key={nested.FieldId}
                        field={nested}
                        onSelect={handleNestedSelect}
                      />
                    ))}
                  </div>
                )}
            </div>
          ))}
        </div>
      );

    case FIELD_TYPES.NUMBER:
    case FIELD_TYPES.INPUT:
      return (
        <div className="field-input-container">
          <input
            type={field.TypeId === FIELD_TYPES.NUMBER ? 'number' : 'text'}
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder={field.TypeId === FIELD_TYPES.NUMBER ? 'Enter number' : 'Enter text'}
            className="field-input"
          />
          <button onClick={handleSubmit} className="field-submit-button">
            Submit
          </button>
        </div>
      );

    default:
      return null;
  }
};

export default FieldRenderer;
