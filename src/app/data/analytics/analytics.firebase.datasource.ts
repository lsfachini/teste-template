import { firebaseAnalyticsClient } from '@app/data/firebase';
import type { AnalyticsEventParams, AnalyticsUserProperties } from '@app/model';
import { firebaseAnalyticsParamsMap, firebaseAnalyticsUserPropertiesMapper } from './mapper';

export const FirebaseAnalyticsDatasource = {
  logEvent<T extends keyof AnalyticsEventParams>(eventName: T, eventParams?: AnalyticsEventParams[T]): void {
    const params = firebaseAnalyticsParamsMap[eventName]?.(eventParams);

    firebaseAnalyticsClient.logEvent(eventName, params);
  },

  setUserId(id: string | null): void {
    firebaseAnalyticsClient.setUserId(id);
  },

  setUserProperties(properties: AnalyticsUserProperties): void {
    const mappedProperties = firebaseAnalyticsUserPropertiesMapper(properties);

    firebaseAnalyticsClient.setUserProperties(mappedProperties);
  },
};
