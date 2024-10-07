import {
  BankAccountBody,
  BankAccountOptions,
  BankListingItem,
  VerifyBankAccountBody,
} from '@/features/BankingDetails/types';
import { Button, Col, Form, Row } from '@/React-Bootstrap';
import { memo, useCallback, useEffect, useState } from 'react';
import {
  useAddBankAccountMutation,
  useEditBankAccountMutation,
  useVerifyBankAccountMutation,
} from '@/service/payoutApi';

import { BANK_DETAILS_VALIDATION } from 'constants/validations';
import { BANK_VERIFICATION_MESAGE } from 'constants/message';
import CheckBox from '@/elements/CheckBox';
import Input from '@/elements/Input';
import Select from '@/elements/Select';
import { getChangedFields } from '@/features/BankingDetails/constants/functional';
import { hasValidationRules } from 'lib/helper/functional';
import { showToast } from '@/toast';
import { useForm } from 'react-hook-form';
import useResponse from 'hooks/useResponse';
import { yupResolver } from '@hookform/resolvers/yup';

function BankDetailsForm({
  bank,
  setRefetch,
  handleClose,
}: {
  bank?: BankListingItem | null;
  setRefetch: React.Dispatch<React.SetStateAction<boolean>>;
  handleClose: () => void;
}) {
  const [addBankAccount, response] = useAddBankAccountMutation();
  const [editBankAccount, responseOfEdit] = useEditBankAccountMutation();
  const [verifyBankAccount, responseOfVerify] = useVerifyBankAccountMutation();
  const [isVerified, setIsVerified] = useState<boolean>(false);
  const [ifscCode, setIfscCode] = useState<string>(bank?.ifscCode ?? '');
  const [isPrimary, setIsPrimary] = useState<boolean>(bank?.isPrimary ?? false);
  const [isChanged, setIsChanged] = useState<boolean>(false);
  const [bankName, setBankName] = useState<string>(bank?.bankName ?? '');
  const [accountType, setAccountType] = useState<string>(
    bank?.accountType ?? '',
  );
  const [verifiedDetails, setVerifiedDetails] =
    useState<Partial<BankListingItem> | null>(null);
  const [accNumber, setAccNumber] = useState<string | undefined>(
    bank?.accountNumber,
  );
  const [accHolder, setAccHolder] = useState<string | undefined>(
    bank?.accountHolder,
  );
  const {
    register,
    handleSubmit,
    getValues,
    setValue,
    setError,
    clearErrors,
    trigger,
    reset,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(BANK_DETAILS_VALIDATION),
    shouldFocusError: true,
    defaultValues: {
      bankName: bank?.bankName,
      accountHolder: bank?.accountHolder,
      accountType: bank?.accountType,
      accountNumber: bank?.accountNumber,
      isPrimary: bank?.isPrimary,
      ifscCode: bank?.ifscCode?.toUpperCase(),
    },
  });
  useResponse({
    response,
    ShowErrorToast: true,
    // ShowSuccessToast: true,
    handleSuccessCallback: () => {
      showToast(BANK_VERIFICATION_MESAGE.added, 'success', {
        toastId: 'bank_add',
      });
      reset({});
      setRefetch(true);
      handleClose();
    },
  });
  useResponse({
    response: responseOfEdit,
    ShowErrorToast: true,
    handleSuccessCallback: () => {
      showToast(BANK_VERIFICATION_MESAGE.updated, 'success', {
        toastId: 'bank_update',
      });
      reset({});
      setRefetch(true);
      handleClose();
    },
  });

  const { data } = useResponse({
    response: responseOfVerify,
    ShowErrorToast: true,
    handleErrorCallback: () => {
      setVerifiedDetails(null);
    },
    handleSuccessCallback: () => detailsChanged(),
  });

  useEffect(() => {
    if (data && data?.verified) {
      setValue('accountHolder', data.accountHolderName?.trim());
      showToast(BANK_VERIFICATION_MESAGE.verify, 'success', {
        toastId: 'bank_verify',
      });
      setIsVerified(true);
    } else if (data) {
      showToast(data.message, 'error');
      setIsVerified(false);
      setVerifiedDetails(null);
    }
  }, [data]);

  const verifyAccount = (bodyData: any, changedData: Partial<any>) => {
    if (
      bank &&
      bank.id &&
      Object.keys(changedData).length > 0 &&
      bodyData.accountNumber === accNumber
    ) {
      if (!isVerified) {
        setVerifiedDetails(bodyData);
        verifyBankAccount({
          accountNumber: bodyData.accountNumber,
          ifscCode: bodyData.ifscCode,
          accountHolderName: bodyData.accountHolder,
        } as VerifyBankAccountBody);
        return;
      }
      editBankAccount({ id: bank.id, body: changedData as BankAccountBody });
    }
  };

  const onSubmitHandler = handleSubmit((bodyData: any) => {
    if (bodyData.accountNumber !== accNumber) {
      setError('accountNumber', {
        message: 'Not Matched',
      });
      return;
    }
    if (bank && bank.id) {
      const { id, ...rest } = bank;
      const changedData = getChangedFields(rest, bodyData);
      verifyAccount(bodyData, changedData);
      return;
    } else {
      if (!isVerified) {
        setVerifiedDetails(bodyData);
        verifyBankAccount({
          accountNumber: bodyData.accountNumber,
          ifscCode: bodyData.ifscCode,
          accountHolderName: bodyData.accountHolder,
        } as VerifyBankAccountBody);
        return;
      }
      addBankAccount({ body: bodyData });
    }
  });

  const onHolderChange = useCallback((e: string) => {
    setValue('accountHolder', e);
    setAccHolder(e);
    trigger('accountHolder');
  }, []);

  const detailsChanged = useCallback(() => {
    const item1 = {
      accountNumber: verifiedDetails?.accountNumber ?? bank?.accountNumber,
      ifscCode: verifiedDetails?.ifscCode ?? bank?.ifscCode,
    };
    const item2 = {
      accountNumber: accNumber,
      ifscCode: ifscCode,
    };
    const diff = getChangedFields(item1, item2) ?? {};
    if (bank && Object.keys(diff).length === 0) {
      setIsVerified(true);
    } else if (Object.keys(diff).length === 0) {
      setIsVerified(true);
    } else {
      setIsVerified(false);
      setVerifiedDetails(null);
    }
  }, [bank, ifscCode, accHolder, verifiedDetails, accNumber]);
  useEffect(() => {
    detailsChanged();
  }, [bank, ifscCode, accNumber]);
  const notMatched = (val2: string, val1?: string) => {
    return val1 && val1.length <= val2.length && val1 !== val2;
  };

  const handleAccountChange = useCallback(
    (e: string) => {
      let value = e.toUpperCase();
      value = value.replace(/[^0-9]/g, '');
      setAccNumber(value);
      if (notMatched(getValues('accountNumber'), value)) {
        setError('accountNumber', {
          message: 'Not Matched',
        });
      } else if (value === getValues('accountNumber')) {
        clearErrors();
      }
    },
    [accNumber, getValues('accountNumber')],
  );

  const handleConfirmAccountChange = useCallback(
    (e: string) => {
      let value = e.toUpperCase();
      value = value.replace(/[^0-9]/g, '');
      setValue('accountNumber', value);
      if (notMatched(value, accNumber)) {
        setError('accountNumber', {
          message: 'Not Matched',
        });
      } else {
        clearErrors();
      }
    },
    [accNumber, getValues('accountNumber')],
  );

  const handleIfscChange = useCallback((e: string) => {
    let value = e.toUpperCase();
    value = value.replace(/[^A-Z0-9]/g, '');
    setIfscCode(value);
    setValue('ifscCode', value);
    trigger('ifscCode');
  }, []);
  useEffect(() => {
    if (bank) {
      const changedData = {
        ...(accNumber && { accountNumber: accNumber }),
        ...(ifscCode && { ifscCode: ifscCode }),
        ...(accHolder && { accountHolder: accHolder }),
        ...(bankName && { bankName }),
        ...(isPrimary && { isPrimary }),
        ...(accountType && {
          accountType,
        }),
      };
      const diff = getChangedFields(bank, changedData as BankListingItem) ?? {};
      if (Object.keys(diff)?.length) {
        setIsChanged(true);
      } else {
        setIsChanged(false);
      }
    }
  }, [
    accNumber,
    bank,
    accHolder,
    ifscCode,
    getValues,
    bankName,
    accountType,
    isPrimary,
  ]);

  return (
    <Form className="login-form" onSubmit={onSubmitHandler}>
      <Row>
        <Col md={6}>
          <Input
            label="Account holders name"
            name="accountHolder"
            autoComplete={false}
            type="text"
            register={register}
            defaultValue={bank?.accountHolder}
            placeholder="Account holders name"
            errors={errors}
            required={hasValidationRules(
              'accountHolder',
              BANK_DETAILS_VALIDATION,
            )}
            onChange={onHolderChange}
            max={200}
          />
        </Col>
        <Col md={6}>
          <Input
            label="Bank Name"
            autoComplete={false}
            name="bankName"
            type="text"
            register={register}
            placeholder="Bank Name"
            defaultValue={bank?.bankName}
            errors={errors}
            max={20}
            onChange={(e: string) => setBankName(e)}
            required={hasValidationRules('bankName', BANK_DETAILS_VALIDATION)}
          />
        </Col>
      </Row>
      <Row>
        <Col md={6}>
          <Input
            label="Account Number"
            name="accountNumber1"
            type="password"
            autoComplete={false}
            isPasswordOpen={true}
            className="input-with-icon"
            defaultValue={bank?.accountNumber}
            onChange={handleAccountChange}
            placeholder="Account Number"
            value={accNumber}
            required={hasValidationRules(
              'accountNumber',
              BANK_DETAILS_VALIDATION,
            )}
            onPaste={(e) => e.preventDefault()}
            onCopy={(e) => e.preventDefault()}
            max={20}
          />
        </Col>
        <Col md={6}>
          <Input
            label="Confirm Account Number"
            name="accountNumber"
            autoComplete={false}
            onPaste={(e) => e.preventDefault()}
            type="text"
            register={register}
            defaultValue={bank?.accountNumber}
            onChange={handleConfirmAccountChange}
            placeholder="Account Number"
            errors={errors}
            required={hasValidationRules(
              'accountNumber',
              BANK_DETAILS_VALIDATION,
            )}
            max={20}
          />
        </Col>
      </Row>

      <Row>
        <Col md={6}>
          <Select
            label="Account Type"
            name="accountType"
            register={register}
            errors={errors}
            disabledOption=""
            defaultValue={''}
            required={hasValidationRules(
              'accountType',
              BANK_DETAILS_VALIDATION,
            )}
            onChange={(e: string) => setAccountType(e)}
            options={BankAccountOptions}
          />
        </Col>
        <Col md={6}>
          <Input
            label="IFSC Code"
            name="ifscCode"
            type="text"
            register={register}
            defaultValue={bank?.ifscCode}
            placeholder="IFSC Code"
            errors={errors}
            onChange={handleIfscChange}
            required={hasValidationRules('ifscCode', BANK_DETAILS_VALIDATION)}
            max={20}
          />
        </Col>
      </Row>
      <Row>
        <Col md={6}>
          <CheckBox
            label="Is this your primary account?"
            name="isPrimary"
            register={register}
            disabled={bank?.isPrimary}
            errors={errors}
            defaultChecked={bank?.isPrimary}
            onChange={(e: any) => setIsPrimary(e?.target?.checked)}
          />
        </Col>
        <Col md={6}>
          <Button
            variant="primary"
            style={{ width: '185px' }}
            type="submit"
            disabled={
              (bank && !isChanged) ||
              responseOfVerify.isLoading ||
              responseOfEdit.isLoading
            }
          >
            {isVerified && bank
              ? 'Update Bank Details'
              : isVerified
                ? 'Add Bank Details'
                : 'Verify Account'}
          </Button>
        </Col>
      </Row>
    </Form>
  );
}

export default memo(BankDetailsForm);
