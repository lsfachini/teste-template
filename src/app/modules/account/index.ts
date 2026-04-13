import { lazy } from 'react';

export const LazyAccountPage = lazy(() => import(/* webpackPrefetch: true */ './account.page'));
export const LazyYourAccountPage = lazy(() => import(/* webpackPrefetch: true */ './your-account.page'));
export const LazyPreferencesPage = lazy(() => import(/* webpackPrefetch: true */ './preferences.page'));
