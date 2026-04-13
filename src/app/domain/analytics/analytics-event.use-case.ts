import { FirebaseAnalyticsDatasource } from '@app/data/analytics';
import type { AnalyticsEventParams } from '@app/model';

export function sendAnalyticsEvent<T extends keyof AnalyticsEventParams>(
  eventName: T,
  ...args: undefined extends AnalyticsEventParams[T]
    ? [params?: AnalyticsEventParams[T]]
    : [params: AnalyticsEventParams[T]]
): void {
  const params = args[0];
  FirebaseAnalyticsDatasource.logEvent<T>(eventName, params);
}
