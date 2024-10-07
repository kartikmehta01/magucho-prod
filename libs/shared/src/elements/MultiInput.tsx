import React, { useState } from 'react';
interface IMultiInput {
  updateList: (list: string[]) => void;
  list: string[];
  disabled: boolean;
  checkValidation?: (value: any) => boolean;
  error?: string;
}
const MultiInput = ({
  updateList,
  list,
  checkValidation,
  disabled = false,
  error,
}: IMultiInput) => {
  const [inputValue, setInputValue] = useState<string>('');
  const [items, setItems] = useState<string[]>(list ?? []);

  const setValidationItems = () => {
    setItems([...items, inputValue.trim()]);
    updateList([...items, inputValue.trim()]);
    setInputValue('');
  };
  const handleKeyDown = (event: any) => {
    if (event.key === 'Enter' && inputValue.trim() !== '') {
      if (checkValidation && checkValidation(inputValue)) {
        setValidationItems();
      } else if (!checkValidation) {
        setValidationItems();
      }
    }
  };

  const handleBlur = () => {
    if (inputValue.trim() !== '') {
      if (checkValidation && checkValidation(inputValue)) {
        setValidationItems();
      } else if (!checkValidation) {
        setValidationItems();
      }
    }
  };

  const handleRemoveItem = (indexToRemove: number) => {
    const updatedItems = items.filter((_, index) => index !== indexToRemove);
    setItems(updatedItems);
    updateList(updatedItems);
  };

  return (
    <>
      <div className="multi-input">
        <div className="input-pills">
          {items.map((item, index) => (
            <div key={index} className="pill">
              <span>{item}</span>
              <button
                disabled={disabled}
                onClick={() => handleRemoveItem(index)}
              >
                &times;
              </button>
            </div>
          ))}
          {!disabled && (
            <input
              type="text"
              value={inputValue}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                setInputValue(e?.target?.value)
              }
              onBlur={handleBlur}
              onKeyDown={handleKeyDown}
              placeholder="Type here to add items"
              className="input-field"
            />
          )}
        </div>
      </div>
      {error && <p className="text-danger">{error}</p>}
    </>
  );
};

export default MultiInput;
