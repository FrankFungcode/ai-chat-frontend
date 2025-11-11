import { gql } from '@apollo/client'

export const SEND_MESSAGE = gql`
  mutation SendMessage($message: String!) {
    sendMessage(message: $message) {
      userMessage {
        id
        content
        role
        createdAt
      }
      aiMessage {
        id
        content
        role
        createdAt
      }
    }
  }
`

export const CLEAR_HISTORY = gql`
  mutation ClearHistory {
    clearHistory
  }
`
