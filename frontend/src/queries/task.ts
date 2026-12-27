import { gql } from "@apollo/client";

export const TASKS = gql`
  query Tasks($status: TaskStatus) {
    tasks(status: $status) {
      id
      title
      description
      status
      dueDate
    }
  }
`;
