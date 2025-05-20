import React, { useEffect, useState } from 'react';

import { AssestTypes } from '@/types';
import { Button } from '@/React-Bootstrap';
import Icon from '@/components/Icon';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';

interface Props {
  readonly label: string | undefined;
  readonly color: string | undefined;
  readonly backgroundColor?: string;
  readonly link?: string;
  readonly id?: string;
  readonly isId?: boolean;
  readonly slug?: string;
  readonly paramkey?: string;
  readonly isParamLink?: boolean;
  readonly isSearchParam?: boolean;
  readonly queryId?: string;
  readonly queryKey?: string;
  readonly idKey?: string;
  readonly activeStepLink?: string;
  isDisabled?: boolean;
  isUrlWithId?: boolean;
  onClick?(): void;
}

export const TableActionButton: React.FC<Props> = ({
  label,
  link,
  id,
  slug,
  paramkey,
  queryKey,
  activeStepLink,
  isDisabled,
  queryId,
  isParamLink,
  isSearchParam,
  isId,
  isUrlWithId = false,
  onClick,
}: Props): React.ReactElement => {
  const searchParams = useSearchParams();
  const [urlToGo, setUrlToGo] = useState<string>('');
  useEffect(() => {
    let symbol = '&';
    if (searchParams?.get('activeTab') === '') {
      symbol = '?';
    } else if (!searchParams?.get('activeTab')) {
      symbol = '?';
    } else if (searchParams?.get('activeTab')) {
      symbol = '?';
    }
    if (paramkey) {
      if (link && link.indexOf('?') >= 0) {
        symbol = '&';
      }
      setUrlToGo(`${link}${symbol}${paramkey}=${slug ?? id}`);
    }

    if (isSearchParam && isId) {
      symbol = '?';
      setUrlToGo(`${link}${symbol}${paramkey}=${id}`);
    } else {
      setUrlToGo(`${link}${symbol}${paramkey}=${slug ?? id}`);
    }
    if (queryId && queryKey) {
      setUrlToGo(
        `${link}${symbol}${paramkey}=${id ?? slug}&${queryKey}=${queryId}`,
      );
    }
    if (activeStepLink) {
      if (isUrlWithId) {
        setUrlToGo(`${link}/${id ?? slug}${symbol}${activeStepLink}`);
      } else if (queryId && queryKey && activeStepLink && (id || slug)) {
        setUrlToGo(
          `${link}${symbol}${paramkey}=${
            id ?? slug
          }?${activeStepLink}&${queryKey}=${queryId}`,
        );
      }
    }
  }, [link, searchParams]);

  if (isDisabled) {
    return <></>;
  }
  return link ? (
    <Link
      href={
        isParamLink
          ? `${link}/${slug ?? id}`
          : isParamLink === false
          ? link
          : urlToGo
      }
      className="btn btn-primary"
    >
      <span className="material-symbols-outlined">
        <Icon name={label ?? 'NOICON'} height={15} width={15} />
      </span>
      {label}
    </Link>
  ) : (
    <Button variant="primary" onClick={onClick}>
      <span className="material-symbols-outlined">
        <Icon name={label ?? 'NOICON'} height={15} width={15} />
      </span>
      {label}
    </Button>
  );
};
