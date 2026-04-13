import type { DataState, DocumentNode, OperationVariables } from '@apollo/client';
import { useMutation as useApolloMutation } from '@apollo/client/react';
import type { AppError } from '@app/model';
import * as React from 'react';

import { mapApolloError } from './graphql-error.mapper';

interface MutationResult<TData> {
  called?: boolean;
  loading: boolean;
  data?: TData;
  error?: AppError;
}

interface MutationOptions<TData, TVariables extends OperationVariables> {
  fetchPolicy?: 'no-cache' | 'network-only';
  onCompleted?: (data: TData) => void;
  onError?: (error: AppError) => void;
  variables?: TVariables;
  context?: Record<string, unknown>;
  refetchQueries?: string[];
  awaitRefetchQueries?: boolean;
}

type MutationTuple<TData, TVariables> = [(variables?: TVariables) => Promise<DataState<TData>>, MutationResult<TData>];

const DEFAULT_CACHE_POLICY = 'no-cache' as const;

export function useMutation<TData = any, TVariables extends OperationVariables = OperationVariables>(
  document: DocumentNode,
  options: MutationOptions<TData, TVariables> = {},
): MutationTuple<TData, TVariables> {
  const { onError, onCompleted, fetchPolicy, ...rest } = options;

  const [apolloMutate, res] = useApolloMutation<TData, TVariables>(document, {
    ...rest,
    fetchPolicy: fetchPolicy ?? DEFAULT_CACHE_POLICY,
    onCompleted,
    // TODO: Remove cast when @apollo/client option types no longer require internal generic constraints (track: @apollo/client > 4.1.x)
  } as any);

  React.useEffect(() => {
    if (res.error) {
      onError?.(mapApolloError(res.error));
    }
  }, [res.error, onError]);

  const mutate = React.useCallback(
    (variables?: TVariables) => {
      return apolloMutate({ variables } as any) as Promise<DataState<TData>>;
    },
    [apolloMutate],
  );

  return [
    mutate,
    {
      called: res.called,
      loading: res.loading,
      data: res.data as TData | undefined,
      error: res.error ? mapApolloError(res.error) : undefined,
    },
  ];
}
