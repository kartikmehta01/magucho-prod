import { Button, Collapse, Form } from '@/React-Bootstrap';

import CustomImage from 'elements/ImageWithPlaceholder';
import { DROPARROW } from '@/assets/images';
import { priceFilterList } from 'constants/static';
import { useState } from 'react';

export interface TagsView {
  label: string;
  value: string;
}
interface FilterProps {
  selectedPrice?: string;
  filterLabel: string;
  updatePrice: (newValue: string) => void;
  clearFilter: () => void;
}

export default function PriceFilter({
  selectedPrice,
  updatePrice,
  filterLabel,
  clearFilter,
}: FilterProps) {
  const [open, setOpen] = useState(false);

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
          {filterLabel + '(INR)'}
          {selectedPrice && '(1)'}
        </Button>
        {selectedPrice && (
          <Button variant="link" className="clr-btn" onClick={clearFilter}>
            Clear
          </Button>
        )}
      </div>
      <Collapse in={open}>
        <div className="tags-container">
          <div className="custom-checkbox tags">
            {priceFilterList?.map((item: TagsView, index: number) => (
              <Form.Check
                checked={selectedPrice === item.value ?? false}
                id={`${new Date().getTime()}${item.value}${index}`}
                key={index}
                label={item.label}
                onChange={() => updatePrice(item.value)}
              />
            ))}
          </div>
        </div>
      </Collapse>
    </div>
  );
}
