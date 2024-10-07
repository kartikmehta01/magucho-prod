import 'react-multi-email/dist/style.css';

import { Form } from '@/React-Bootstrap';
import { ReactMultiEmail } from 'react-multi-email';

interface Props {
  emails: string[];
  setEmails: React.Dispatch<React.SetStateAction<string[]>>;
  required: boolean;
}

function MultiEmailInput({ emails, setEmails, required = false }: Props) {
  return (
    <Form className="mb-3">
      <Form.Label>Email</Form.Label>
      {required && <span className="text-danger mt-2">* </span>}
      <ReactMultiEmail
        placeholder="Input your emails"
        emails={emails}
        onChange={(_emails: string[]) => {
          setEmails(_emails);
        }}
        autoFocus={true}
        getLabel={(email, index, removeEmail) => {
          return (
            <div data-tag key={index}>
              <div data-tag-item>{email}</div>
              <span data-tag-handle onClick={() => removeEmail(index)}>
                ×
              </span>
            </div>
          );
        }}
      />
    </Form>
  );
}

export default MultiEmailInput;
