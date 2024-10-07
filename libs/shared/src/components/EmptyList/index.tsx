'use client';

import CustomImage from '../../elements/ImageWithPlaceholder';
import { NODATA } from '@/assets/images';

export default function EmptyList({
  listName,
  subTitle = true,
  className = '',
  message = '',
  messageHead,
  customMessage = '',
}: {
  listName: string;
  subTitle?: boolean;
  className?: string;
  message?: string;
  messageHead?: string;
  customMessage?: string;
}) {
  return (
    <section className={`product ${className}`}>
      <div className="no-data-found">
        <CustomImage
          src={NODATA}
          alt="No data"
          width={291}
          height={228}
          className="no-data-image"
        />
        {message ? (
          <>
            {messageHead && <h1>{messageHead}</h1>}
            <p>{message}</p>
          </>
        ) : customMessage ? (
          <h1>{customMessage}</h1>
        ) : (
          <>
            <h1>No {listName} with these specifications!</h1>
            {subTitle && (
              <p>Please adjust the filters to get better results.</p>
            )}
          </>
        )}
      </div>
    </section>
  );
}
