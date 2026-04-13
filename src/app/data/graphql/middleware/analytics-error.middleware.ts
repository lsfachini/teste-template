import { CombinedGraphQLErrors } from '@apollo/client/errors';
import { onError } from '@apollo/client/link/error';
import { FirebaseAnalyticsDatasource } from '@app/data/analytics';
import { getErrorCodeAndMessage, mapApolloError } from '@app/data/graphql/graphql-error.mapper';
import { AnalyticsEvent } from '@app/model';

export const analyticsErrorMiddleware = onError(response => {
  const { error } = response;

  if (error) {
    const { code } = getErrorCodeAndMessage(response);
    const appError = mapApolloError(error);

    const path = CombinedGraphQLErrors.is(error)
      ? (error.errors[0]?.path?.toString() ?? response.operation.operationName)
      : response.operation.operationName;

    FirebaseAnalyticsDatasource.logEvent(AnalyticsEvent.AppError, {
      origin: 'api',
      baseUrl: process.env.EXPO_PUBLIC_BASE_URL,
      type: appError.type,
      message: appError.message,
      path,
      code: code.toString(),
    });
  }
});
