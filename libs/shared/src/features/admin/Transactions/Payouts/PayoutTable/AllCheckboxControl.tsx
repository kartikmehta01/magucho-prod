import CheckBox from '@/elements/CheckBox';
import { useCallback, useContext, useEffect, useState } from 'react';
import { PayoutContext } from './PayoutContextProvider';

const AllCheckboxControl = ({
  handleAddAll,
  handleDeleteAll,
}: {
  handleDeleteAll?: () => void;
  handleAddAll?: () => void;
}) => {
  const context = useContext(PayoutContext);
  const [checked, setChecked] = useState<boolean>(true);

  const handleAllChecked = useCallback(
    (checked: boolean) => {
      if (checked && handleAddAll) {
        setChecked(checked);
        handleAddAll();
      } else if (!checked && handleDeleteAll) {
        setChecked(checked);
        handleDeleteAll();
      }
    },
    [checked, handleAddAll, handleDeleteAll],
  );
  useEffect(() => {
    if (context?.allRows.length === context?.totalLength) {
      setChecked(true);
    } else {
      setChecked(false);
    }
  }, [context, context?.allRows]);

  return (
    <CheckBox
      name={'allCheck'}
      onChange={(e: any) => handleAllChecked(e?.target?.checked)}
      checked={checked}
      label={''}
      value={'allCheckBoxControl'}
    />
  );
};

export default AllCheckboxControl;
