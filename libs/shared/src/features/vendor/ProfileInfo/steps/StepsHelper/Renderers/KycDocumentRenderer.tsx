import Select, { OptionsProps } from '@/elements/Select';
import { DocumentType } from '../../../types';
import { memo, useEffect, useState } from 'react';

const KycDocumentRenderer = memo(
  ({
    docOptions,
    isVerified,
    setDocumentType,
    disableDocChange = false,
  }: {
    docOptions: DocumentType[] | undefined;
    isVerified: boolean;
    setDocumentType: (e: string) => void;
    disableDocChange?: boolean;
  }) => {
    const [selectedOption, setSelectedOption] = useState<string>('');
    const [optionDisabled, setOptionDisabled] = useState<boolean>(false);

    useEffect(() => {
      if (docOptions && docOptions.length === 1) {
        setSelectedOption(docOptions[0].value);
        setDocumentType(docOptions[0].value);
      }
    }, [docOptions]);

    useEffect(() => {
      if (isVerified) {
        setOptionDisabled(isVerified);
        return;
      } else if (docOptions && docOptions.length === 1) {
        setOptionDisabled(true);
      }
    }, [docOptions, isVerified]);

    const handleOptionChange = (e: string) => {
      setSelectedOption(e);
      setDocumentType(e);
    };
    return docOptions?.length ? (
      <Select
        label="Select the document"
        onChange={handleOptionChange}
        name="documents"
        disabled={optionDisabled || disableDocChange}
        required={true}
        value={selectedOption}
        disabledOption=""
        options={[
          {
            label: 'Select the Document',
            value: '',
          },
          ...docOptions,
        ]}
      />
    ) : (
      <></>
    );
  },
);

export default KycDocumentRenderer;
