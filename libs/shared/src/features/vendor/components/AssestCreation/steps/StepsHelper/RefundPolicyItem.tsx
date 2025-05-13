import { memo, useCallback, useState, useEffect } from 'react';

import Input from '@/elements/Input';
import { Form } from '@/React-Bootstrap';
import { PolicyDetail } from '@/features/vendor/types';
import Icon from '@/components/Icon';
import styles from './RefundPolicyItem.module.scss';
import './RefundPolicyGlobal.css';
import CustomDropdown from './CustomDropdown';

interface IRefundPolicyItemProps {
  item: PolicyDetail;
  register: any;
  errors: any;
  onDelete?: () => void;
}

const RefundPolicyItem = ({
  item,
  register,
  errors,
  onDelete,
}: IRefundPolicyItemProps) => {
  const [selectedDays, setSelectedDays] = useState<number>(item.days || 0);
  const [selectedHours, setSelectedHours] = useState<number>(item.hours || 0);

  useEffect(() => {
    setSelectedDays(item.days || 0);
    setSelectedHours(item.hours || 0);
  }, [item]);

  const getErrorMessage = useCallback(() => {
    if (Array.isArray(errors?.policies)) {
      if (errors.policies[item.order - 1]) {
        if (errors.policies[item.order - 1]?.value?.message)
          return errors.policies[item.order - 1].value.message;
        if (errors.policies[item.order - 1]?.days?.message)
          return errors.policies[item.order - 1].days.message;
        if (errors.policies[item.order - 1]?.hours?.message)
          return errors.policies[item.order - 1].hours.message;
      }
      return '';
    }
    return '';
  }, [errors, item]);

  // Generate options for days dropdown (0-31)
  const daysOptions = [
    { value: 0, label: 'Select Days' },
    ...Array.from({ length: 32 }, (_, i) => ({
      value: i,
      label: `${i} ${i === 1 ? 'Day' : 'Days'}`
    }))
  ];

  // Generate options for hours dropdown (0-23)
  const hoursOptions = [
    { value: 0, label: 'Select Hours' },
    ...Array.from({ length: 24 }, (_, i) => ({
      value: i,
      label: `${i} ${i === 1 ? 'Hour' : 'Hours'}`
    }))
  ];

  const handleDaysChange = (value: number) => {
    setSelectedDays(value);
  };

  const handleHoursChange = (value: number) => {
    setSelectedHours(value);
  };

  return (
    <div className={styles.refundRule}>
      <div className={styles.ruleHeader}>
        <h6 className={styles.ruleTitle}>Rule No.{item.order}</h6>
        {onDelete && (
          <div className={styles.removeButton} onClick={onDelete}>
            <span>Remove</span>
            <Icon name="delete" height={16} width={16} />
          </div>
        )}
      </div>
      
      <div className={styles.ruleLabels}>
        <div className={styles.percentageLabel}>
          Refund Percentage (%) <span className={styles.required}>*</span>
        </div>
        <div className={styles.timeLabel}>
         &nbsp;&nbsp;&nbsp;If cancelled before <span className={styles.required}>*</span>
        </div>
      </div>
      
      <div className={styles.ruleInputs}>
        <div className={styles.percentageInput}>
          <Input
            name={`policies[${item.order - 1}].value`}
            register={register}
            type="number"
            required={true}
            min={0}
            max={100}
            placeholder="Enter percentage"
            defaultValue={item.value || 0}
          />
        </div>
        
        <div className={styles.timeInputs}>
          <div className={styles.daysDropdown}>
            <CustomDropdown
              options={daysOptions}
              value={selectedDays}
              onChange={handleDaysChange}
              placeholder="Select Days"
              name={`policies[${item.order - 1}].days`}
              register={register}
            />
          </div>
          
          <div className={styles.hoursDropdown}>
            <CustomDropdown
              options={hoursOptions}
              value={selectedHours}
              onChange={handleHoursChange}
              placeholder="Select Hours"
              name={`policies[${item.order - 1}].hours`}
              register={register}
            />
          </div>
        </div>
      </div>
      
      {getErrorMessage() && (
        <div className="text-danger error-message mt-2">{getErrorMessage()}</div>
      )}
    </div>
  );
};

export default memo(RefundPolicyItem);
