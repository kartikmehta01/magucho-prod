import CheckBox from '@/elements/CheckBox';
import { useCallback, useContext, useEffect, useState } from 'react';
import { PayoutContext } from './PayoutContextProvider';

const CheckboxControl = ({ id, type }: { id: string; type: string }) => {
  const context = useContext(PayoutContext);
  const [checked, setChecked] = useState<boolean>(false);
  const findElementById = useCallback(() => {
    if (context && context.allRows?.length) {
      return context.allRows.some(
        (item) => item.id === id && item.type === type,
      );
    } else {
      return false;
    }
  }, [context, context?.allRows, id, type]);

  const handleSingleChecked = useCallback(
    (checked: boolean) => {
      if (context && checked) {
        const element = context.allRows.find(
          (item) => item.id === id && item.type === type,
        );
        !element && context.handleAdd({ id, type });
      } else {
        context?.handleDelete(id, type);
      }
    },
    [context, checked, id, type],
  );
  useEffect(() => {
    setChecked(findElementById());
  }, [context, context?.allRows, id, type]);
  return (
    <CheckBox
      id={id}
      label={``}
      name={`check${id + type}`}
      checked={checked ? true : false}
      onChange={(e: any) => {
        setChecked(e?.target.checked);
        handleSingleChecked(e?.target.checked);
      }}
      value={id + type}
    />
  );
};

export default CheckboxControl;
