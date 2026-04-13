import type {
  DocumentNode,
  ErrorPolicy,
  ObservableQuery,
  OperationVariables,
  Unmasked,
  WatchQueryFetchPolicy,
} from '@apollo/client';
import { useLazyQuery as useApolloLazyQuery, useQuery as useApolloQuery } from '@apollo/client/react';
import type { AppError } from '@app/model';
import * as React from 'react';

import { mapApolloError } from './graphql-error.mapper';

export type FetchMoreParams<
  TData,
  TVariables extends OperationVariables = OperationVariables,
> = ObservableQuery.FetchMoreOptions<TData, TVariables>;

interface QueryResult<TData, TVariables extends OperationVariables = OperationVariables> {
  called?: boolean;
  loading: boolean;
  data?: TData;
  error?: AppError;
  refetch: (variables?: TVariables) => void;
  fetchMore: (params: FetchMoreParams<TData, TVariables>) => void;
  updateQuery: (data: Unmasked<TData>) => void;
}

// Apollo Client 4 removed onError from useQuery options; errors are handled via result.error
interface QueryOptions<_TData, _TVariables extends OperationVariables> {
  fetchPolicy?: WatchQueryFetchPolicy;
  errorPolicy?: ErrorPolicy;
  skip?: boolean;
  pollInterval?: number;
  notifyOnNetworkStatusChange?: boolean;
  returnPartialData?: boolean;
  onError?: (error: AppError) => void;
}

const DEFAULT_CACHE_POLICY: WatchQueryFetchPolicy = 'cache-and-network';

export function useQuery<TData = any, TVariables extends OperationVariables = OperationVariables>(
  document: DocumentNode,
  variables?: TVariables,
  options: QueryOptions<TData, TVariables> = {},
): QueryResult<TData, TVariables> {
  const { onError, ...apolloOptions } = options;

  const {
    fetchMore: apolloFetchMore,
    refetch: apolloRefetch,
    updateQuery: apolloUpdateQuery,
    ...res
  } = useApolloQuery<TData, TVariables>(document, {
    variables,
    fetchPolicy: apolloOptions.fetchPolicy ?? DEFAULT_CACHE_POLICY,
    errorPolicy: apolloOptions.errorPolicy,
    skip: apolloOptions.skip,
    pollInterval: apolloOptions.pollInterval,
    notifyOnNetworkStatusChange: apolloOptions.notifyOnNetworkStatusChange,
    returnPartialData: apolloOptions.returnPartialData,
    // TODO: Remove cast when @apollo/client option types no longer require internal generic constraints (track: @apollo/client > 4.1.x)
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
  } as any);

  const mappedError = res.error ? mapApolloError(res.error) : undefined;

  React.useEffect(() => {
    if (res.error) {
      onError?.(mapApolloError(res.error));
    }
  }, [res.error, onError]);

  const fetchMore = React.useCallback(
    (params: FetchMoreParams<TData, TVariables>) => {
      apolloFetchMore(params as Parameters<typeof apolloFetchMore>[0]);
    },
    [apolloFetchMore],
  );

  const refetch = React.useCallback(
    (vars?: TVariables) => {
      apolloRefetch(vars);
    },
    [apolloRefetch],
  );

  const updateQuery = React.useCallback(
    (data: Unmasked<TData>) => {
      apolloUpdateQuery(() => data);
    },
    [apolloUpdateQuery],
  );

  return {
    loading: res.loading,
    data: res.data as TData | undefined,
    error: mappedError,
    fetchMore,
    refetch,
    updateQuery,
  };
}

type LazyQueryExecFunction<TData, TVariables extends OperationVariables> = (
  vars?: TVariables,
) => Promise<TData | undefined>;

type LazyQueryResultTuple<TData, TVariables extends OperationVariables> = [
  execute: LazyQueryExecFunction<TData, TVariables>,
  result: QueryResult<TData, TVariables>,
];

export function useLazyQuery<TData = any, TVariables extends OperationVariables = OperationVariables>(
  document: DocumentNode,
  options: Omit<QueryOptions<TData, TVariables>, 'skip'> = {},
): LazyQueryResultTuple<TData, TVariables> {
  const { onError, ...apolloOptions } = options;

  const [apolloQuery, { fetchMore: apolloFetchMore, refetch: apolloRefetch, updateQuery: apolloUpdateQuery, ...res }] =
    useApolloLazyQuery<TData, TVariables>(document, {
      fetchPolicy: apolloOptions.fetchPolicy ?? DEFAULT_CACHE_POLICY,
      errorPolicy: apolloOptions.errorPolicy,
      pollInterval: apolloOptions.pollInterval,
      notifyOnNetworkStatusChange: apolloOptions.notifyOnNetworkStatusChange,
      returnPartialData: apolloOptions.returnPartialData,
      // TODO: Remove cast when @apollo/client option types no longer require internal generic constraints (track: @apollo/client > 4.1.x)
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } as any);

  const mappedError = res.error ? mapApolloError(res.error) : undefined;

  const fetchMore = React.useCallback(
    (params: FetchMoreParams<TData, TVariables>) => {
      apolloFetchMore(params as Parameters<typeof apolloFetchMore>[0]);
    },
    [apolloFetchMore],
  );

  const refetch = React.useCallback(
    (variables?: TVariables) => {
      apolloRefetch(variables);
    },
    [apolloRefetch],
  );

  const updateQuery = React.useCallback(
    (data: Unmasked<TData>) => {
      apolloUpdateQuery(() => data);
    },
    [apolloUpdateQuery],
  );

  const performQuery = React.useCallback(
    (vars?: TVariables): Promise<TData | undefined> => {
      return new Promise<TData | undefined>((resolve, reject) => {
        apolloQuery({ variables: vars } as any)
          .then(result => {
            resolve(result.data as TData | undefined);
          })
          .catch((error: unknown) => {
            const errorLike = error instanceof Error ? error : new Error(String(error));
            const mapped = mapApolloError(errorLike);
            onError?.(mapped);
            reject(mapped);
          })
          .finally(() => {});
      });
    },
    [onError, apolloQuery],
  );

  return [
    performQuery,
    {
      called: 'called' in res ? (res.called as boolean) : undefined,
      loading: res.loading,
      data: res.data as TData | undefined,
      error: mappedError,
      fetchMore,
      refetch,
      updateQuery,
    },
  ];
}
