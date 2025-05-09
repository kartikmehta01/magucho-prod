import { memo, useCallback, useState, useEffect } from 'react';

import Input from '@/elements/Input';
import { Form } from '@/React-Bootstrap';
import { PolicyDetail } from '@/features/vendor/types';
import Icon from '@/components/Icon';
import styles from './RefundPolicyItem.module.scss';
import './RefundPolicyGlobal.css';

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
    <option key="days-label" value="" disabled>
      Select Days
    </option>,
    ...Array.from({ length: 32 }, (_, i) => (
      <option key={i} value={i}>
        {i} {i === 1 ? 'Day' : 'Days'}
      </option>
    ))
  ];

  // Generate options for hours dropdown (0-24)
  const hoursOptions = [
    <option key="hours-label" value="" disabled>
      Select Hours
    </option>,
    ...Array.from({ length: 25 }, (_, i) => (
      <option key={i} value={i}>
        {i} {i === 1 ? 'Hour' : 'Hours'}
      </option>
    ))
  ];

  const handleDaysChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const value = parseInt(e.target.value, 10);
    setSelectedDays(value);
  };

  const handleHoursChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const value = parseInt(e.target.value, 10);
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
            <Form.Select
              name={`policies[${item.order - 1}].days`}
              {...register(`policies[${item.order - 1}].days`)}
              defaultValue={item.days || 0}
              onChange={handleDaysChange}
              className="form-select"
              style={{ backgroundColor: 'white', color: 'black' }}
            >
              {daysOptions}
            </Form.Select>
          </div>
          
          <div className={styles.hoursDropdown}>
            <Form.Select
              name={`policies[${item.order - 1}].hours`}
              {...register(`policies[${item.order - 1}].hours`)}
              defaultValue={item.hours || 0}
              onChange={handleHoursChange}
              className="form-select"
              style={{ backgroundColor: 'white', color: 'black' }}
            >
              {hoursOptions}
            </Form.Select>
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
