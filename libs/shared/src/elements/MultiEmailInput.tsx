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
      <style>
        {`
          .email-input {
            background-color: #F9FAFB !important;
            border: 1px solid #E5E7EB !important;
          }
          .email-input:focus {
            background-color: #F9FAFB !important;
            box-shadow: none !important;
            border: 1px solid #E5E7EB !important;
          }
        `}
      </style>
      <Form.Label style={{ 
        color: '#000000', 
        fontSize: '20px',
        marginBottom: '8px',
        fontWeight: 'normal',
        marginTop: '8px',
        textTransform: 'none'
      }}>Share access to users</Form.Label>
      {required && <span className="text-danger mt-2"></span>}
      <ReactMultiEmail
        placeholder="Enter email ids of the users"
        emails={emails}
        onChange={(_emails: string[]) => {
          setEmails(_emails);
        }}
        autoFocus={true}
        style={{
          backgroundColor: '#F9FAFB',
          border: '1px solid #E5E7EB',
          padding: '0.5rem',
          borderRadius: '4px'
        }}
        inputClassName="email-input"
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
