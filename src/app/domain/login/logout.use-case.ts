import { AnalyticsServices, sendAnalyticsEvent } from '@app/domain/analytics';
import { AnalyticsEvent } from '@app/model';
import { userStoreInstance } from '@app/stores';

const logoutActions = () => {
  sendAnalyticsEvent(AnalyticsEvent.Logout);
  AnalyticsServices.logout();
  userStoreInstance.remove();
};

export const LogoutUseCase = {
  exec: logoutActions,
};
