import { FC } from 'react'
import { MessageRole } from '../../types/chat'
import { User, Bot } from 'lucide-react'

interface ChatMessageProps {
  content: string
  role: MessageRole
  timestamp: string
}

export const ChatMessage: FC<ChatMessageProps> = ({ content, role, timestamp }) => {
  const isUser = role === MessageRole.USER
  const formattedTime = new Date(timestamp).toLocaleTimeString('zh-CN', {
    hour: '2-digit',
    minute: '2-digit',
  })

  return (
    <div className={`flex gap-3 ${isUser ? 'justify-end' : 'justify-start'} mb-4`}>
      {!isUser && (
        <div className="flex-shrink-0 w-8 h-8 rounded-full bg-blue-500 flex items-center justify-center">
          <Bot className="w-5 h-5 text-white" />
        </div>
      )}
      <div className={`flex flex-col max-w-[70%] ${isUser ? 'items-end' : 'items-start'}`}>
        <div
          className={`rounded-lg px-4 py-2 ${
            isUser
              ? 'bg-blue-500 text-white rounded-br-none'
              : 'bg-white text-gray-900 rounded-bl-none shadow-sm border border-gray-200'
          }`}
        >
          <p className="whitespace-pre-wrap break-words">{content}</p>
        </div>
        <span className="text-xs text-gray-400 mt-1 px-1">{formattedTime}</span>
      </div>
      {isUser && (
        <div className="flex-shrink-0 w-8 h-8 rounded-full bg-gray-500 flex items-center justify-center">
          <User className="w-5 h-5 text-white" />
        </div>
      )}
    </div>
  )
}
