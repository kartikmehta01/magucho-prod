import Select, { OptionsProps } from '@/elements/Select';
import { AssestTypes, PriceOptionDto } from '@/types';
import { useEffect, useState } from 'react';

export default function PriceOptionDropdown({
  typeOfAsset,
  priceOptions,
  optionSelected,
  setOptionSelected,
}: {
  typeOfAsset: AssestTypes;
  priceOptions: PriceOptionDto[];
  optionSelected?: PriceOptionDto;
  setOptionSelected: React.Dispatch<
    React.SetStateAction<PriceOptionDto | undefined>
  >;
}) {
  const [dropDown, setDropDown] = useState<OptionsProps[]>([]);

  useEffect(() => {
    if (
      typeOfAsset === AssestTypes.PRODUCT &&
      priceOptions &&
      priceOptions.length > 0
    ) {
      let list: OptionsProps[] = priceOptions.map((item) => {
        if (item.isDefault) {
          setOptionSelected(item);
        }
        return {
          label: `${item.name} = ${item.price} `,
          value: JSON.stringify(item),
        };
      });
      list = [
        {
          label: 'Select Price Options',
          value: '',
        },
        ...list,
      ];
      setDropDown(list);
    }
  }, [typeOfAsset, priceOptions]);

  return (
    typeOfAsset === AssestTypes.PRODUCT && (
      <Select
        name="Options"
        required={false}
        defaultValue={
          optionSelected && optionSelected.description
            ? JSON.stringify(optionSelected)
            : ''
        }
        options={dropDown}
        disabledOption=""
        onChange={(e) => {
          setOptionSelected(JSON.parse(e as string));
        }}
      />
    )
  );
}
