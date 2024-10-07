'use client';

import { memo } from 'react';
import { Button, Form } from '@/React-Bootstrap';
import Select, { OptionsProps } from '@/elements/Select';
import TextArea from '@/elements/TextArea';
import CheckBox from '@/elements/CheckBox';

interface IConciergeStatusFormProp {
  onSubmitHandler: (e: any) => void;
  Conciergeoptions: OptionsProps[];
  register: any;
  errors: any;
  button?: string;
  title?: string;
}

const ConciergeStatusForm = ({
  onSubmitHandler,
  Conciergeoptions,
  register,
  errors,
  button,
  title,
}: IConciergeStatusFormProp) => {
  return (
    <Form onSubmit={onSubmitHandler}>
      {title && <div className="modal-title h4 mb-2">{title}</div>}
      <Select
        disabledOption={''}
        options={Conciergeoptions}
        required={true}
        defaultValue={''}
        label="Status"
        register={register}
        name={'status'}
        errors={errors}
      />
      <TextArea
        row={1}
        label="Remarks"
        placeholder="Write your remarks here"
        name={'remarks'}
        type={'text'}
        required={true}
        register={register}
        errors={errors}
      />
      <CheckBox
        register={register}
        errors={errors}
        id="notify"
        name={'notifyUser'}
        label={'Notify User'}
      />
      {button && (
        <Form.Group className="form-group text-end">
          <Button type="submit" className="modal-btn">
            {button}
          </Button>
        </Form.Group>
      )}
    </Form>
  );
};

export default memo(ConciergeStatusForm);
