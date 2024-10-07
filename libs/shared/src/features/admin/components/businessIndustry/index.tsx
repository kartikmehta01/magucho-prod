import Select, { OptionsProps } from '@/elements/Select';
import { useGetBusinessIndustryOptionsQuery } from '@/service/vendorApiServices/vendorCompanies';
interface BusinessIndustryDropDownProps {
  register?: any;
  errors?: any;
  disabled?: boolean;
  required: boolean;
  labelFor?: string;
  hoverTitle?: string;
  defaultValue?: string;
  label?: string;
  name: string;
}
const BusinessIndustry = ({
  labelFor,
  label,
  hoverTitle,
  register,
  defaultValue,
  disabled,
  required,
  errors,
  name,
}: BusinessIndustryDropDownProps) => {
  const { data: businessIndustryOptions } = useGetBusinessIndustryOptionsQuery(
    {},
  );
  if (labelFor && businessIndustryOptions) {
    const label = businessIndustryOptions?.find(
      (itemNew) => itemNew.value === labelFor,
    )?.label;
    return <>{label ?? '-'}</>;
  } else if (businessIndustryOptions) {
    return (
      <Select
        disabled={disabled}
        label={label}
        name={name}
        register={register}
        errors={errors}
        defaultValue={defaultValue ?? ''}
        disabledOption=""
        options={[
          { label: 'Select Bussiness Industry', value: '' },
          ...(businessIndustryOptions as OptionsProps[]),
        ]}
        required={required}
        hoverTitle={hoverTitle}
      />
    );
  }
};

export default BusinessIndustry;
