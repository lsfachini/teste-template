import type { DocumentNode, ErrorPolicy, OperationVariables } from '@apollo/client';
import { type QueryRef, skipToken, useBackgroundQuery as useApolloBackgroundQuery } from '@apollo/client/react';
import * as React from 'react';

import type { FetchMoreParams } from './graphql-query.hook';

interface BackgroundQueryResult<TData, TVariables extends OperationVariables = OperationVariables> {
  refetch: (variables?: TVariables) => void;
  fetchMore: (params: FetchMoreParams<TData, TVariables>) => void;
}

interface BackgroundQueryOptions {
  fetchPolicy?: useApolloBackgroundQuery.FetchPolicy;
  errorPolicy?: ErrorPolicy;
  skip?: boolean;
}

type BackgroundQueryTuple<TData, TVariables extends OperationVariables = OperationVariables> = [
  QueryRef<TData> | undefined,
  BackgroundQueryResult<TData, TVariables>,
];

const DEFAULT_CACHE_POLICY: useApolloBackgroundQuery.FetchPolicy = 'cache-and-network';

export function useBackgroundQuery<TData = unknown, TVariables extends OperationVariables = OperationVariables>(
  document: DocumentNode,
  variables?: TVariables,
  options: BackgroundQueryOptions = {},
): BackgroundQueryTuple<TData, TVariables> {
  const fetchPolicy = options.fetchPolicy ?? DEFAULT_CACHE_POLICY;

  const [queryRef, { fetchMore: apolloFetchMore, refetch: apolloRefetch }] = useApolloBackgroundQuery<
    TData,
    TVariables
  >(
    document,
    options.skip
      ? skipToken
      : ({
          variables,
          fetchPolicy,
          errorPolicy: options.errorPolicy,
          // TODO: Remove cast when @apollo/client option types accept plain objects without the SkipToken conditional constraint (track: @apollo/client > 4.1.x)
        } as any),
  );

  const fetchMore = React.useCallback(
    (vars: FetchMoreParams<TData, TVariables>) => {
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

  return [queryRef, { fetchMore, refetch }];
}
