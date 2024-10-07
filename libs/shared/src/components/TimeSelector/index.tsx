import { Col } from '@/React-Bootstrap';
import Select, { OptionsProps } from '@/elements/Select';
import { AmPmOptions } from '@/features/AssetDetails/constant/static';
import { memo, useEffect, useState } from 'react';
import { FieldErrors } from 'react-hook-form';

export type TimeSlectorType = {
  hour?: string;
  min?: string;
  amPm?: string;
};

const TimeSelector = memo(
  ({
    name,
    label,
    minuteOptions,
    required,
    defaultTime,
    errors,
    onTimeChange,
  }: {
    name: string;
    label?: string;
    minuteOptions: OptionsProps[];
    required: boolean;
    errors: FieldErrors;
    defaultTime?: TimeSlectorType;
    onTimeChange?(name: string, dayTime?: TimeSlectorType): void;
  }) => {
    const [dayTime, setDayTime] = useState<TimeSlectorType>();

    const generateHourOptions = (): OptionsProps[] => {
      const options: OptionsProps[] = [{ label: 'HH', value: '' }];
      for (let i = 1; i <= 12; i++) {
        options.push({
          label: i.toString(),
          value: i.toString(),
        });
      }
      return options;
    };

    const handleTimeChange = (
      name: string,
      key: keyof TimeSlectorType,
      value: string | number | Date,
    ) => {
      const time = { ...dayTime, [key]: value };
      onTimeChange && onTimeChange(name, time);
      setDayTime((prev) => ({ ...prev, [key]: value }));
    };
    useEffect(() => {
      if (
        defaultTime &&
        defaultTime.hour &&
        defaultTime.min &&
        defaultTime.min
      ) {
        setDayTime(defaultTime);
      }
    }, []);

    return (
      <div>
        <div className="row" style={{ alignItems: 'end' }}>
          <Col md={4}>
            <Select
              label={label}
              onChange={(e) => {
                handleTimeChange(name, 'hour', e);
              }}
              name={name}
              disabledOption=""
              value={dayTime ? dayTime.hour : ''}
              options={generateHourOptions()}
              required={required}
            />
          </Col>
          <Col md={4}>
            <Select
              onChange={(e) => handleTimeChange(name, 'min', e)}
              name={name}
              disabledOption={''}
              value={dayTime ? dayTime.min : ''}
              options={minuteOptions}
              required={false}
            />
          </Col>
          <Col md={4}>
            <Select
              onChange={(e) => handleTimeChange(name, 'amPm', e)}
              name={name}
              disabledOption=""
              value={dayTime ? dayTime.amPm : ''}
              options={AmPmOptions}
              required={false}
            />
          </Col>
        </div>
        {errors && errors[name] && (
          <p className="text-danger">{errors[name]?.message?.toString()}</p>
        )}
      </div>
    );
  },
);
export default TimeSelector;
