'use client';

import { Button, Collapse } from '@/React-Bootstrap';
import { useCallback, useState } from 'react';

import CustomImage from 'elements/ImageWithPlaceholder';
import { DROPARROW } from '@/assets/images';

interface IDropDownPros {
  children: React.ReactNode;
  refetch?: () => void;
  label?: string;
}

const DropDown = ({ children, refetch, label }: IDropDownPros) => {
  const [open, setOpen] = useState(false);
  const toggleView = useCallback(() => {
    setOpen(!open);
    if (!open && refetch) {
      refetch();
    }
  }, [open]);

  return (
    <div className="invoice-section py-0">
      <div className="header-with-btn mb-0">
        <Button
          variant="link"
          aria-controls="history-booking"
          aria-expanded={open}
          onClick={toggleView}
        >
          {label ?? ''}
          <CustomImage
            noPlaceholder={true}
            src={DROPARROW}
            alt="Drop arrow"
            width={12}
            height={12}
          />
        </Button>
      </div>
      <Collapse in={open}>
        <div id="history-booking" className="p-4 py-0">
          <div className="table-scroll-screen">{children}</div>
        </div>
      </Collapse>
    </div>
  );
};

export default DropDown;
