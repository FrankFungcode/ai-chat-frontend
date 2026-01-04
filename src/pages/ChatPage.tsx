import { useState } from 'react'
import { useMutation } from '@apollo/client'
import { ChatContainer } from '../components/chat/ChatContainer'
import { ChatInput } from '../components/chat/ChatInput'
import { SEND_MESSAGE, CLEAR_HISTORY } from '../graphql/mutations/chat'
import { Message } from '../types/chat'
import { MessageCircle, Trash2 } from 'lucide-react'

function ChatPage() {
  const [messages, setMessages] = useState<Message[]>([])
  const [sendMessage, { loading }] = useMutation(SEND_MESSAGE)
  const [clearHistory] = useMutation(CLEAR_HISTORY)

  const handleSendMessage = async (content: string) => {
    try {
      const { data } = await sendMessage({
        variables: { message: content },
      })

      if (data?.sendMessage) {
        setMessages((prev) => [
          ...prev,
          data.sendMessage.userMessage,
          data.sendMessage.aiMessage,
        ])
      }
    } catch (error) {
      console.error('发送消息失败:', error)
      alert('发送消息失败，请检查后端服务是否正常运行')
    }
  }

  const handleClearHistory = async () => {
    if (window.confirm('确定要清除所有聊天记录吗？')) {
      try {
        await clearHistory()
        setMessages([])
      } catch (error) {
        console.error('清除聊天记录失败:', error)
        alert('清除聊天记录失败，请检查后端服务是否正常运行')
      }
    }
  }

  return (
    <div className="flex flex-col h-screen">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <MessageCircle className="w-6 h-6 text-blue-500" />
          <h1 className="text-xl font-semibold text-gray-800">AI Chat</h1>
        </div>
        <button
          onClick={handleClearHistory}
          disabled={messages.length === 0}
          className="flex items-center gap-2 px-3 py-2 text-sm text-gray-600 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <Trash2 className="w-4 h-4" />
          <span>清除记录</span>
        </button>
      </header>

      {/* Chat Container */}
      <ChatContainer messages={messages} loading={loading} />

      {/* Input */}
      <ChatInput onSendMessage={handleSendMessage} disabled={loading} />
    </div>
  )
}

export default ChatPage
