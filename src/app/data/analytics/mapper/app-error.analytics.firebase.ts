import { type AnalyticsEvent, type AnalyticsEventParams, ErrorType, type InAppErrorEvent } from '@app/model';

interface BaseAppErrorParamsDto {
  message: string;
  type: string;
  additional_info?: string;
}

interface InAppErrorFirebaseParams extends BaseAppErrorParamsDto {
  origin: 'in_app';
}

interface ApiAppErrorFirebaseParams extends BaseAppErrorParamsDto {
  origin: 'api';
  path?: string;
  base_url?: string;
  code?: string;
}

export function appErrorFirebaseParamsMapper(
  event: AnalyticsEventParams[AnalyticsEvent.AppError],
): ApiAppErrorFirebaseParams | InAppErrorFirebaseParams {
  if (isInAppError(event)) {
    return {
      origin: 'in_app',
      message: event.message,
      type: event.type,
      additional_info: event.additionalInfo,
    };
  }

  return {
    origin: 'api',
    message: event.message,
    type: mapErrorTypeToApiError[event.type],
    base_url: event.baseUrl,
    path: event.path,
    code: event.code?.toString(),
  };
}

const isInAppError = (event: AnalyticsEventParams[AnalyticsEvent.AppError]): event is InAppErrorEvent => {
  return event.origin === 'in_app';
};

const mapErrorTypeToApiError: Record<ErrorType, string> = {
  [ErrorType.Authorization]: 'not_authorized',
  [ErrorType.BadRequest]: 'bad_request',
  [ErrorType.Connection]: 'connection_error',
  [ErrorType.Internal]: 'internal_error',
  [ErrorType.NotFound]: 'not_found',
  [ErrorType.Timeout]: 'timeout',
  [ErrorType.Unknown]: 'unknown',
};
