import { gql } from '@apollo/client'

export const GET_CHAT_HISTORY = gql`
  query GetChatHistory($limit: Int) {
    chatHistory(limit: $limit) {
      id
      content
      role
      createdAt
    }
  }
`

export const HEALTH_CHECK = gql`
  query HealthCheck {
    health
  }
`
