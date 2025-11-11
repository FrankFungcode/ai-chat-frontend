import { FC, useRef, useEffect } from 'react'
import { Message } from '../../types/chat'
import { ChatMessage } from './ChatMessage'
import { Loader2 } from 'lucide-react'

interface ChatContainerProps {
  messages: Message[]
  loading?: boolean
}

export const ChatContainer: FC<ChatContainerProps> = ({ messages, loading = false }) => {
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  return (
    <div className="flex-1 overflow-y-auto p-4 space-y-4">
      <div className="max-w-4xl mx-auto">
        {messages.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full text-gray-400 space-y-2">
            <p className="text-lg">欢迎使用 AI Chat</p>
            <p className="text-sm">开始对话吧！</p>
          </div>
        ) : (
          messages.map((message) => (
            <ChatMessage
              key={message.id}
              content={message.content}
              role={message.role}
              timestamp={message.createdAt}
            />
          ))
        )}
        {loading && (
          <div className="flex items-center gap-2 text-gray-400">
            <Loader2 className="w-4 h-4 animate-spin" />
            <span>AI 正在思考...</span>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>
    </div>
  )
}
