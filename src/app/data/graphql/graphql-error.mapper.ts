import type { ErrorLike } from '@apollo/client';
import { CombinedGraphQLErrors } from '@apollo/client/errors';
import type { ErrorLink } from '@apollo/client/link/error';
import { AppError, ErrorType } from '@app/model';
import type { GraphQLFormattedError } from 'graphql';

interface NetworkError {
  statusCode?: number;
  response?: { status: number };
  bodyText?: string;
  result?: { errors?: Array<{ message: string }> };
}

export type CustomGraphQLError = GraphQLFormattedError & { extensions?: { code?: number } };

export function mapApolloError(error: ErrorLike): AppError {
  console.warn('[GraphQLError] Error:', JSON.stringify(error, null, 2));

  if (isTimeoutError(error.message)) {
    return new AppError(ErrorType.Timeout);
  }

  if (isConnectionError(error.message)) {
    return new AppError(ErrorType.Connection);
  }

  if (CombinedGraphQLErrors.is(error)) {
    const errors = error.errors as CustomGraphQLError[];
    if (errors.length > 0) {
      return handleGraphQLError(errors);
    }
  }

  const networkError = error as NetworkError;
  if (networkError.statusCode !== undefined || networkError.response !== undefined) {
    return handleNetworkError(networkError, error.message);
  }

  console.warn('[GraphQLError] Invalid error format.');
  return new AppError(ErrorType.Internal, error.message);
}

export function handleNetworkError(networkError: NetworkError, fallbackMessage: string): AppError {
  let message = '';
  let type: ErrorType = ErrorType.Internal;

  if (networkError.result?.errors && networkError.result.errors.length > 0) {
    const [networkErr] = networkError.result.errors;
    message = networkErr.message ?? fallbackMessage;
  } else if (networkError.response?.status === 401) {
    type = ErrorType.Authorization;
  } else {
    console.warn('[NetworkError] Unexpected network error.');
    message = networkError.bodyText ?? fallbackMessage;
  }

  return new AppError(type, message);
}

function handleGraphQLError([graphQLError]: CustomGraphQLError[]): AppError {
  const code = graphQLError.extensions?.code as number | undefined;
  const type =
    code !== undefined
      ? (graphQLErrorCodeTypeMap[code] ?? graphQLErrorCodeTypeMap.default)
      : graphQLErrorCodeTypeMap.default;
  return new AppError(type, graphQLError.message);
}

type ErrorCodeTypeMap = { default: ErrorType } & { [code: number]: ErrorType };

const graphQLErrorCodeTypeMap: ErrorCodeTypeMap = {
  401: ErrorType.Authorization,
  404: ErrorType.NotFound,
  default: ErrorType.Internal,
};

function isTimeoutError(message: string): boolean {
  return message.includes('timeout');
}

function isConnectionError(message: string): boolean {
  return message.includes('Network request failed');
}

export function getErrorCodeAndMessage({ error }: ErrorLink.ErrorHandlerOptions): {
  code: number;
  message: string;
} {
  if (CombinedGraphQLErrors.is(error)) {
    const errors = error.errors as CustomGraphQLError[];
    const graphQlError = errors.find(e => !!e.extensions?.code) ?? errors[0];
    return {
      code: (graphQlError?.extensions?.code as number | undefined) ?? 0,
      message: graphQlError?.message ?? '',
    };
  }

  const networkError = error as NetworkError;
  return {
    code: networkError?.statusCode ?? networkError?.response?.status ?? 0,
    message: networkError?.result?.errors?.[0]?.message ?? error.message ?? '',
  };
}
