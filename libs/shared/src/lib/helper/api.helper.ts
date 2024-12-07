import { DeleteKey, buildUrlWithFilters } from './functional';

interface IQueryParams {
  endpoint: string;
  headers?: Record<string, string>;
}

type QueryFunction<T> = (
  params: T,
  OptionsProps?: IBasicQueryFilter,
) => {
  url: string;
  headers: Record<string, string>;
};

interface IBasicQueryFilter {
  isReplaceableId?: boolean;
  isReplaceableSlug?: boolean;
  isAppendingAllBodyProps?: boolean;
  deleteKey?: string;
}

export const createURLWithProps = (
  props: any,
  url: string,
  queryOptions?: IBasicQueryFilter,
) => {
  if (!queryOptions) return url;
  if (queryOptions?.isReplaceableId) return url.replace(':id', props?.id);
  if (queryOptions?.isReplaceableSlug) return url.replace(':slug', props?.slug);
  if (queryOptions?.isAppendingAllBodyProps) {
    const newProps = { ...props };
    if (queryOptions?.deleteKey) {
      DeleteKey(newProps, queryOptions.deleteKey);
    }
    return `${url}?${buildUrlWithFilters(newProps)}`;
  }
  return url;
};

export const transformResponse = <T>(
  response: { data: T },
  meta: any,
  arg: any,
): T => {
  return response.data;
};

export const createGetRequest = <T>(params: IQueryParams): QueryFunction<T> => {
  return (props, queryOptions) => {
    return {
      url: createURLWithProps(props, params.endpoint, queryOptions),
      method: 'GET',
      headers: {
        'Content-type': 'application/json; charset=UTF-8',
        ...params.headers,
      },
    };
  };
};

export const createPostRequest = <T>(
  params: IQueryParams,
): QueryFunction<T> => {
  return (body) => {
    return {
      url: createURLWithProps(body, params.endpoint),
      method: 'POST',
      headers: {
        'Content-type': 'application/json; charset=UTF-8',
        ...params.headers,
      },
      body,
    };
  };
};

export const createPutRequest = <T>(params: IQueryParams): QueryFunction<T> => {
  return (body) => {
    return {
      url: createURLWithProps(body, params.endpoint),
      method: 'PUT',
      headers: {
        'Content-type': 'application/json; charset=UTF-8',
        ...params.headers,
      },
      body,
    };
  };
};
