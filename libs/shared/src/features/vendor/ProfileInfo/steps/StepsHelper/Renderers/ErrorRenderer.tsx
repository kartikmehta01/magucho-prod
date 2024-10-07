import { ErrorMessageType } from '../../../types';
import { memo } from 'react';

const ErrorRenderer = memo(
  ({
    errorMessage,
    documentType,
  }: {
    errorMessage?: ErrorMessageType | null;
    documentType?: string;
  }) => {
    return (
      errorMessage?.unmatched?.length && (
        <div className="error-container">
          {!errorMessage?.statusCode && (
            <p>
              We are unable to verify your {documentType} details. The following
              information you entered does not match our records
            </p>
          )}
          <ul>
            {errorMessage?.unmatched?.map((item) =>
              errorMessage?.unmatched?.length === 1 ? (
                <p key={item} dangerouslySetInnerHTML={{ __html: item }} />
              ) : (
                <li key={item}>{item}</li>
              ),
            )}
          </ul>
        </div>
      )
    );
  },
);

export default ErrorRenderer;
