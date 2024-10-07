import { Button, Collapse, Form } from '@/React-Bootstrap';

import CustomImage from 'elements/ImageWithPlaceholder';
import { DROPARROW } from '@/assets/images';
import { useState } from 'react';

export interface TagsView {
  label: string;
  value: string;
}

interface FilterProps {
  itemList: string[];
  updateItemList: (id: string) => void;
  clearItemList: () => void;
  filterLabel: string;
  itemTags?: TagsView[];
}

export default function AssetsFilters({
  itemList,
  updateItemList,
  clearItemList,
  filterLabel,
  itemTags,
}: FilterProps) {
  const handleSetitemList = (id: string) => {
    updateItemList(id);
  };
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
          {filterLabel} {itemList.length > 0 && `(${itemList.length})`}
        </Button>
        {itemList.length > 0 && (
          <Button variant="link" className="clr-btn" onClick={clearItemList}>
            Clear
          </Button>
        )}
      </div>
      <Collapse in={open}>
        <div className="tags-container">
          <div className="custom-checkbox tags">
            {itemTags?.map((item: TagsView, index: number) => (
              <Form.Check
                checked={itemList.includes(item.value) ?? false}
                id={`${new Date().getTime()}${item.value}${index}`}
                key={index}
                label={item.label}
                onChange={() => handleSetitemList(item.value)}
              />
            ))}
          </div>
        </div>
      </Collapse>
    </div>
  );
}
