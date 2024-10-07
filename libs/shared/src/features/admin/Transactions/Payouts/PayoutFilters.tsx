import { useCallback, useEffect, useState } from 'react';
import Input from '@/elements/Input';
import Select, { OptionsProps } from '@/elements/Select';
import useResponse from 'hooks/useResponse';
import { TransactionViewItem } from '../../types';
import {
  convertArrayToKeyValueFormat,
  getDayOfMonth,
  getPreviousMonthCurrentYear,
} from 'lib/helper/functional';
import { useGetBankAccountListMutation } from '@/service/payoutApi';
import { BankListingItem } from '@/features/BankingDetails/types';
import PayoutTable from './PayoutTable';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { TRANSACTION_FILTER_VALIDATION } from '../constant/transaction.validation';
import {
  findTheValueOfPrimaryAccount,
  getSingleBankDataFromList,
} from '../constant/helper';
import { useGetOptionsDataQuery } from '@/service/tagsApi';
import {
  FilterSearchUrls,
  MIN_LENGTH_SERACHABLE_SELECT_FOR_SEARCH,
} from 'constants/static';
import SearchableSelect from '@/components/SearchableSelect';

const PayoutFilters = ({
  setData,
  setBankData,
  setCompanyId,
  refetch,
  setRefetch,
}: {
  setData: (data: TransactionViewItem[]) => void;
  setBankData: (data: BankListingItem | undefined) => void;
  setCompanyId: (id: string) => void;
  setRefetch: (val: boolean) => void;
  refetch: boolean;
}) => {
  const { setValue, register } = useForm({
    resolver: yupResolver(TRANSACTION_FILTER_VALIDATION),
    shouldFocusError: true,
  });
  // const [getAllVendors, response] = useGetFilteredVendorsMutation();
  const [vendorId, setVendorId] = useState<string>();
  const [bankId, setbankId] = useState<string>();
  const [dateAndYear, setDateAndYear] = useState<string>(
    getPreviousMonthCurrentYear(),
  );
  const [getBankList, bankResponse] = useGetBankAccountListMutation();
  const [debouncedInputValue, setDebouncedInputValue] = useState<string>('');
  const [searchText, setSearchText] = useState<string>('');
  const [listOfVendors, setlistOfVendors] = useState<OptionsProps[]>([]);
  const [listOfSearchItems, setListOfSearchItems] = useState<OptionsProps[]>(
    [],
  );
  const [filterArgs, setFilterArgs] = useState<{
    search?: string;
  }>();
  // const { data, isSuccess } = useResponse({ response });
  const [bankData, setBankListData] = useState<BankListingItem[]>([]);
  const { data: bankList } = useResponse({ response: bankResponse });
  const { data } = useGetOptionsDataQuery({
    url: FilterSearchUrls.VENDOR,
    ...filterArgs,
  });
  useEffect(() => {
    if (bankList) {
      setBankListData(bankList);
    }
  }, [bankList]);
  useEffect(() => {
    if (refetch) {
      setValue('bank', '');
      setbankId('');
      setRefetch(false);
      setlistOfVendors([]);
      setFilterArgs({});
    }
  }, [refetch]);
  useEffect(() => {
    if (vendorId) {
      getBankList({ id: vendorId });
      setCompanyId(vendorId);
    }
  }, [vendorId]);

  useEffect(() => {
    if (bankData && bankId) {
      const bankItem = getSingleBankDataFromList(bankData, bankId);
      if (bankItem) {
        setBankData(bankItem);
      }
    }
  }, [bankData, bankId]);
  useEffect(() => {
    if (data && data?.length) {
      setListOfSearchItems(data);
      if (listOfVendors?.length === 0) setlistOfVendors(data);
    }
  }, [data]);
  const handleSearch = useCallback(
    (item: string) => {
      if (item === '') {
        setListOfSearchItems(listOfVendors);
      }
      let trimmedItem = item?.trim();
      if (trimmedItem?.length >= MIN_LENGTH_SERACHABLE_SELECT_FOR_SEARCH) {
        setSearchText(trimmedItem);
      }
    },
    [listOfVendors],
  );
  useEffect(() => {
    // Debouncing implementation here
    const timeoutId = setTimeout(() => {
      setDebouncedInputValue(searchText);
    }, 500);
    return () => clearTimeout(timeoutId);
  }, [searchText, 500]);
  useEffect(() => {
    if (debouncedInputValue) {
      setFilterArgs({ search: debouncedInputValue });
    }
  }, [debouncedInputValue]);

  useEffect(() => {
    if (bankData) {
      setValue('bank', findTheValueOfPrimaryAccount(bankData));
      setbankId(findTheValueOfPrimaryAccount(bankData));
    }
  }, [bankData]);
  return (
    <>
      <div className="row">
        <div className="col-md-4 mt-1">
          <SearchableSelect
            placeholder="Enter the company Name"
            label={'Select a Company'}
            isMulti={false}
            onInput={(e: string) => handleSearch(e)}
            options={
              listOfSearchItems ? listOfSearchItems : listOfVendors ?? []
            }
            name={''}
            required={false}
            onChange={(e: string) => setVendorId(e)}
          />
        </div>
        <div className="col-md-4">
          <Select
            disabled={!bankData?.length}
            name="bank"
            label="Select a bank account"
            required={true}
            register={register}
            defaultValue={
              bankData?.length ? findTheValueOfPrimaryAccount(bankData) : ''
            }
            onChange={(e: string) => setbankId(e)}
            disabledOption={''}
            options={[
              {
                label: bankData?.length ? 'Select the Bank' : 'No Bank Found',
                value: '',
              },
              ...convertArrayToKeyValueFormat<BankListingItem>({
                array: bankData,
                labelKey: 'accountNumber',
                valueKey: 'id',
              }),
            ]}
          />
        </div>
        <div className="col-md-4">
          <Input
            label="Select Billing Month"
            onChange={(e: string) => setDateAndYear(e)}
            required={false}
            type="month"
            name="month"
            min="2020-01"
            defaultValue={dateAndYear}
            max={getPreviousMonthCurrentYear()}
          />
        </div>
      </div>
      {vendorId && bankId && (
        <PayoutTable
          endDate={getDayOfMonth({
            dateString: dateAndYear as string,
            startOfMonth: false,
          })}
          startDate={getDayOfMonth({
            dateString: dateAndYear as string,
            startOfMonth: true,
          })}
          setData={setData}
          id={vendorId as string}
        />
      )}
    </>
  );
};

export default PayoutFilters;
