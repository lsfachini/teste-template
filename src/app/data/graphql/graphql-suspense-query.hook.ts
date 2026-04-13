import type { DocumentNode, ErrorPolicy, OperationVariables } from '@apollo/client';
import { skipToken, useSuspenseQuery as useApolloSuspenseQuery } from '@apollo/client/react';
import type { AppError } from '@app/model';
import * as React from 'react';

import { mapApolloError } from './graphql-error.mapper';
import type { FetchMoreParams } from './graphql-query.hook';

interface SuspenseQueryResult<TData, TVariables extends OperationVariables = OperationVariables> {
  data?: TData;
  error?: AppError;
  refetch: (variables?: TVariables) => void;
  fetchMore: (params: FetchMoreParams<TData | undefined, TVariables>) => void;
}

interface SuspenseQueryOptions {
  fetchPolicy?: useApolloSuspenseQuery.FetchPolicy;
  errorPolicy?: ErrorPolicy;
  skip?: boolean;
}

const DEFAULT_CACHE_POLICY: useApolloSuspenseQuery.FetchPolicy = 'cache-and-network';

export function useSuspenseQuery<TData = unknown, TVariables extends OperationVariables = OperationVariables>(
  document: DocumentNode,
  variables?: TVariables,
  options: SuspenseQueryOptions = {},
): SuspenseQueryResult<TData, TVariables> {
  const fetchPolicy = options.fetchPolicy ?? DEFAULT_CACHE_POLICY;

  const {
    fetchMore: apolloFetchMore,
    refetch: apolloRefetch,
    ...res
  } = useApolloSuspenseQuery<TData, TVariables>(
    document,
    options.skip
      ? skipToken
      : ({
          variables,
          fetchPolicy,
          errorPolicy: options.errorPolicy,
          // TODO: Remove cast when @apollo/client option types accept plain objects without the SkipToken conditional constraint (track: @apollo/client > 4.1.x)
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
        } as any),
  );

  const fetchMore = React.useCallback(
    (vars: FetchMoreParams<TData | undefined, TVariables>) => {
      apolloFetchMore(vars as Parameters<typeof apolloFetchMore>[0]);
    },
    [apolloFetchMore],
  );

  const refetch = React.useCallback(
    (vars?: TVariables) => {
      apolloRefetch(vars);
    },
    [apolloRefetch],
  );

  return {
    data: res.data as TData | undefined,
    error: res.error ? mapApolloError(res.error) : undefined,
    fetchMore,
    refetch,
  };
}
