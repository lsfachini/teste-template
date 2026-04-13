import { gql } from '@apollo/client';
import type { QueryResult } from '@apollo/client/react';
import type * as Types from '../base-schema';
export type UserQueryVariables = Types.Exact<{ [key: string]: never }>;

export type UserQuery = {
  __typename?: 'Query';
  user: { __typename?: 'User'; id: string; name: string; email: string };
};

export const UserDocument = gql`
    query User {
  user {
    id
    name
    email
  }
}
    `;
export type UserQueryResult = QueryResult<UserQuery, UserQueryVariables>;
