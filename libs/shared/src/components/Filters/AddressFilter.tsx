import { Button, Collapse } from '@/React-Bootstrap';
import GoogleAddress, { GoogleAddressType } from '@/elements/GoogleAddress';
import { useController, useForm } from 'react-hook-form';
import { useEffect, useState } from 'react';

import CustomImage from 'elements/ImageWithPlaceholder';
import { DROPARROW } from '@/assets/images';

export interface TagsView {
  label: string;
  value: string;
}

interface FilterProps {
  state?: string;
  city?: string;
  updateState: (val: string) => void;
  updateCity: (val: string) => void;
  clearLocation: () => void;
  filterLabel: string;
}

export default function AddressFilter({
  state,
  city,
  updateState,
  updateCity,
  clearLocation,
  filterLabel,
}: FilterProps) {
  const { setValue, register } = useForm({
    defaultValues: {
      location: '',
    },
  });

  const [open, setOpen] = useState(false);
  const [clear, setClear] = useState(false);

  const handleSetitem = (setableObject: GoogleAddressType | null) => {
    setValue(
      'location',
      setableObject?.state && setableObject?.city
        ? `${setableObject?.city}, ${setableObject?.state}`
        : setableObject?.state ?? '',
    );
    setableObject?.state && updateState(setableObject?.state);
    setableObject?.city && updateCity(setableObject?.city);
  };

  useEffect(() => {
    if (!state && !city) {
      setClear(true);
      setValue('location', '');
    }
  }, [state, city]);

  const onTextChange = (val: string) => {
    setValue('location', val);
  };

  return (
    <div className="filter-box full-width">
      <div className="header-with-btn" onClick={() => setOpen(!open)}>
        <Button
          variant="link"
          aria-controls="category-text"
          aria-expanded={open}
        >
          <CustomImage
            noPlaceholder={true}
            src={DROPARROW}
            alt="Drop arrow"
            width={12}
            height={12}
          />
          {filterLabel} {(state || city) && `(1)`}
        </Button>
        {(state || city) && (
          <Button
            variant="link"
            className="clr-btn"
            onClick={() => {
              setClear(true);
              clearLocation();
            }}
          >
            Clear
          </Button>
        )}
      </div>
      <Collapse in={open}>
        <div className="tags-container select-location">
          <GoogleAddress
            setAddress={handleSetitem}
            name={'location'}
            register={register}
            onTextChange={onTextChange}
            type="text"
            placeholder={'Choose Location'}
            required={false}
            clear={clear}
            setClear={setClear}
          />
        </div>
      </Collapse>
    </div>
  );
}
