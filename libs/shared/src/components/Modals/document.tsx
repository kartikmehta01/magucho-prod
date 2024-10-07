import { Col, Form, Row } from '@/React-Bootstrap';
import Select, { OptionsProps } from '@/elements/Select';
import { memo, useEffect, useState } from 'react';

import { FieldErrors } from 'react-hook-form';
import { VerificationDocType } from '@/features/vendor/types';

const KycDocument = memo(
  ({
    verificationType,
    docOptions,
    isIdentityVerified = false,
    setDocumentType,
    register,
    document,
    errors,
    setValue,
  }: {
    verificationType: string | VerificationDocType;
    docOptions: OptionsProps[];
    isIdentityVerified: boolean;
    register: any;
    errors: FieldErrors;
    document: string;
    setDocumentType: (val: string) => void;
    setValue?: any;
  }) => {
    const [defaultKyc, setDefaultKyc] = useState<string>('');
    useEffect(() => {
      if (docOptions.length === 1) {
        setDefaultKyc(docOptions[0].value);
        setDocumentType(docOptions[0].value);
        setValue('kycType', docOptions[0].value);
      }
    }, [docOptions]);

    useEffect(() => {
      if (!document) {
        setDefaultKyc('');
      } else {
        setDefaultKyc(document);
      }
    }, [document]);
    return (
      <Row>
        <Col>
          <Form.Group className="form-group">
            {docOptions && docOptions?.length ? (
              <Select
                label="Document Type"
                onChange={(e: string) => {
                  setDefaultKyc(e);
                  setDocumentType(e);
                }}
                name="kycType"
                required={true}
                register={register}
                errors={errors}
                value={defaultKyc}
                options={
                  [
                    {
                      label: 'Select the Document',
                      value: '',
                    },
                    ...docOptions,
                  ] as OptionsProps[]
                }
              />
            ) : (
              <>No Documents found/Already Approved</>
            )}
          </Form.Group>
        </Col>
      </Row>
    );
  },
);

export default KycDocument;
