import { FirebaseAnalyticsDatasource } from '@app/data/analytics';
import type { AnalyticsUserProperties } from '@app/model';

export const AnalyticsServices = {
  setUserId(userId: string | null): void {
    FirebaseAnalyticsDatasource.setUserId(userId);
  },

  setUserProperties(properties: AnalyticsUserProperties): void {
    FirebaseAnalyticsDatasource.setUserProperties(properties);
  },

  login(userId: string, userProperties: AnalyticsUserProperties): void {
    FirebaseAnalyticsDatasource.setUserId(userId);
    FirebaseAnalyticsDatasource.setUserProperties(userProperties);
  },

  logout(): void {
    FirebaseAnalyticsDatasource.setUserId(null);
  },
};
