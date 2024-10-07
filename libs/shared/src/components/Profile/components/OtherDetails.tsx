import { Form } from '@/React-Bootstrap';
import { useAppSelector } from 'hooks/storeHook';
import { useState } from 'react';
import Input from '@/elements/Input';
import { MaritalStatusOptions } from 'constants/static';
import MultiInput from '@/elements/MultiInput';
import Select from '@/elements/Select';

const OtherDetails = ({
  setValue,
  register,
  startEdit,
  errors,
}: {
  setValue: any;
  register: any;
  startEdit: boolean;
  errors?: any;
}) => {
  const { user } = useAppSelector((state) => state.loggedInUser);
  const [interests, setInterests] = useState<string[]>(
    user?.userDetails?.interests ?? [],
  );

  return (
    <div>
      <Select
        label="Marital status"
        name="userDetails.maritalStatus"
        options={MaritalStatusOptions}
        defaultValue={user?.userDetails?.maritalStatus ?? ''}
        register={register}
        disabled={!startEdit}
        required={false}
        errors={errors}
      />
      <Input
        label="Children"
        name="userDetails.children"
        type="number"
        defaultValue={user?.userDetails?.children}
        register={register}
        disabled={!startEdit}
        required={false}
        externalError={
          errors &&
          errors['userDetails'] &&
          errors['userDetails']['children']?.message
        }
      />
      <Form.Group className="form-group" controlId="firstName">
        <Form.Label>Interests</Form.Label>
        <MultiInput
          disabled={!startEdit}
          list={interests}
          updateList={(list: string[]) => {
            setInterests(list);
            setValue('userDetails.interests', list);
          }}
          error={
            errors?.userDetails?.interests?.find(
              (item: { message: string }) => item?.message.length > 0,
            )?.message
          }
        />
      </Form.Group>
    </div>
  );
};

export default OtherDetails;
