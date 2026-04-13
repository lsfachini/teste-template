import { gql } from '@apollo/client';
import type { MutationHookOptions, MutationResult } from '@apollo/client/react';
import type * as Types from '../base-schema';
import { UserFragmentDoc } from './user.fragment';
export type LoginMutationVariables = Types.Exact<{
  data: Types.LoginInput;
}>;

export type LoginMutation = {
  __typename?: 'Mutation';
  login: {
    __typename?: 'Login';
    token: string;
    user: { __typename?: 'User'; id: string; name: string; email: string };
  };
};

export const LoginDocument = gql`
    mutation Login($data: LoginInput!) {
  login(data: $data) {
    token
    user {
      ...User
    }
  }
}
    ${UserFragmentDoc}`;
export type LoginMutationResult = MutationResult<LoginMutation>;
export type LoginMutationOptions = MutationHookOptions<LoginMutation, LoginMutationVariables>;
