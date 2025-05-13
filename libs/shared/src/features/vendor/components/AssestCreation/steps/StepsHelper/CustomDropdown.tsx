import { useState, useRef, useEffect } from 'react';
import styles from './RefundPolicyItem.module.scss';

interface CustomDropdownProps {
  options: { value: number; label: string }[];
  value: number;
  onChange: (value: number) => void;
  placeholder: string;
  name: string;
  register?: any;
}

const CustomDropdown = ({
  options,
  value,
  onChange,
  placeholder,
  name,
  register,
}: CustomDropdownProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSelect = (optionValue: number) => {
    onChange(optionValue);
    setIsOpen(false);
  };

  // Find the selected option, excluding the placeholder
  const selectedOption = options.find(opt => opt.value === value && opt.label !== placeholder) || 
    { value: value, label: value === 0 ? '0' : placeholder };

  return (
    <div className={styles.customDropdown} ref={dropdownRef}>
      <div 
        className={styles.dropdownHeader}
        onClick={() => setIsOpen(!isOpen)}
      >
        <span>{selectedOption.label}</span>
        <span className={styles.dropdownArrow}>▼</span>
      </div>
      
      {isOpen && (
        <div className={styles.dropdownList}>
          {options.map((option) => (
            <div
              key={option.value}
              className={`${styles.dropdownItem} ${option.value === value ? styles.selected : ''}`}
              onClick={() => handleSelect(option.value)}
            >
              {option.label}
            </div>
          ))}
        </div>
      )}
      
      <input
        type="hidden"
        {...register(name)}
        value={value}
      />
    </div>
  );
};

export default CustomDropdown; 