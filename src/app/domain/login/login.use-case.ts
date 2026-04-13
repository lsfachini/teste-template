import type { DataState } from '@apollo/client';
import { useMutation } from '@app/data/graphql';
import {
  LoginDocument,
  type LoginMutation,
  type LoginMutationVariables,
} from '@app/data/graphql/generated/login.mutation';
import { AnalyticsEvent, type AppError } from '@app/model';
import { useUserStore } from '@app/stores';
import { AnalyticsServices, sendAnalyticsEvent } from '../analytics';

interface LoginUseCaseParams {
  onCompleted?: () => void;
  onError?: () => void;
}

export function useLogin(params?: LoginUseCaseParams): {
  login: (variables?: LoginMutationVariables) => Promise<DataState<LoginMutation>>;
  data?: LoginMutation;
  error?: AppError;
  loading: boolean;
} {
  const [, setUser] = useUserStore();
  const [login, { data, error, loading }] = useMutation<LoginMutation, LoginMutationVariables>(LoginDocument, {
    onCompleted: loginResult => {
      AnalyticsServices.login(loginResult.login.user.id, {
        sampleProperty: 'sampleValue',
        sampleNullableProperty: null,
        sampleBooleanProperty: true,
      });
      sendAnalyticsEvent(AnalyticsEvent.Login);

      setUser({
        ...loginResult.login.user,
        token: loginResult.login.token,
      });
      params?.onCompleted?.();
    },
    onError: params?.onError,
  });

  return {
    login,
    data,
    error,
    loading,
  };
}
