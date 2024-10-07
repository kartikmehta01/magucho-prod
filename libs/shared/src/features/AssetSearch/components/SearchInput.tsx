import { SEARCHBLUE, SEARCH_NORMAL } from '@/assets/images';

import CustomImage from 'elements/ImageWithPlaceholder';
import { Form } from '@/React-Bootstrap';
import Input from 'elements/Input';
import { memo } from 'react';

interface SearchInputPros {
  isPopupSearch: boolean;
  onChange(val: string): void;
  defaultValue: string;
  onClick(): void;
}
const SearchInput = ({
  isPopupSearch,
  onChange,
  defaultValue,
  onClick,
}: SearchInputPros) => {
  return (
    <Form className="search-container">
      <CustomImage
        noPlaceholder={true}
        className="search-icon"
        src={isPopupSearch ? SEARCHBLUE : SEARCH_NORMAL}
        alt="Search"
        onClick={onClick}
        width={18}
        height={18}
      />
      <Input
        type="text"
        name="main-search"
        value={defaultValue}
        onChange={onChange}
        required={false}
        className="search-input"
        placeholder="Activity by Name, Category or Provider"
        focus={isPopupSearch}
        autoComplete={false}
      />
    </Form>
  );
};

export default memo(SearchInput);
