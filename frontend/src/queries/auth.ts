import { gql } from "@apollo/client";

export const SIGNUP = gql`
  mutation Signup($input: AccountInput!) {
    signup(input: $input) {
      id
    }
  }
`;

export const SIGNIN = gql`
  mutation Signin($input: AccountInput!) {
    signin(input: $input) {
      token
    }
  }
`;
