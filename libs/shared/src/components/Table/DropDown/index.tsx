import { Dropdown } from '@/React-Bootstrap';
import ImageWithPlaceholder from '@/elements/ImageWithPlaceholder';
import { MORE } from '@/assets/images';
import { ReactNode } from 'react';
interface Props {
  children: ReactNode;
}
function ActionDropDown({ children }: Props) {
  return (
    <Dropdown className="more-dropdown-form">
      <Dropdown.Toggle variant="link" id="dropdown-basic">
        <ImageWithPlaceholder src={MORE} alt="More" width={24} height={24} />
      </Dropdown.Toggle>
      <Dropdown.Menu>{children}</Dropdown.Menu>
    </Dropdown>
  );
}

export default ActionDropDown;
