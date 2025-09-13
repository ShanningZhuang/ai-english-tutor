import React, { useState, useRef, useEffect } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Send, Bot, User } from 'lucide-react'
import { cn } from '@/lib/utils'

interface Message {
  id: number
  type: 'user' | 'ai'
  content: string
  timestamp: Date
}

export default function AITutorChat() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      type: 'ai',
      content: '你好！我是你的AI英语助教。有什么关于这篇文章的问题吗？我会用启发式的方式帮助你理解，而不是直接给出答案。',
      timestamp: new Date()
    }
  ])
  const [inputValue, setInputValue] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const handleSendMessage = async () => {
    if (!inputValue.trim() || isLoading) return

    const userMessage: Message = {
      id: messages.length + 1,
      type: 'user',
      content: inputValue.trim(),
      timestamp: new Date()
    }

    setMessages(prev => [...prev, userMessage])
    setInputValue('')
    setIsLoading(true)

    // Simulate AI response (in real implementation, this would call an API)
    setTimeout(() => {
      const aiResponse: Message = {
        id: messages.length + 2,
        type: 'ai',
        content: getAIResponse(userMessage.content),
        timestamp: new Date()
      }
      setMessages(prev => [...prev, aiResponse])
      setIsLoading(false)
    }, 1000)
  }

  const getAIResponse = (userInput: string): string => {
    const input = userInput.toLowerCase()

    // Simple response logic for demonstration
    if (input.includes('duality') || input.includes('双重性')) {
      return '很好的问题！让我们思考一下：当文章说"technology presents a complex duality"时，作者想表达什么？你能从文章中找到技术既有好处也有坏处的例子吗？试着列出一些。'
    } else if (input.includes('main idea') || input.includes('主要观点')) {
      return '要理解段落的主要观点，让我们一起分析：这段话的第一句通常会告诉我们什么？然后其他句子是如何支持或解释这个观点的？你能用自己的话总结一下吗？'
    } else if (input.includes('vocabulary') || input.includes('词汇')) {
      return '学习新词汇很重要！你提到的单词在文章中是如何使用的？试着看看它前后的句子，能不能从上下文猜出它的意思？然后我们再确认是否正确。'
    } else if (input.includes('automation') || input.includes('自动化')) {
      return '自动化是一个很有趣的话题。文章中提到自动化时，是在讨论什么问题？你觉得为什么作者认为自动化既有效率又构成威胁？'
    } else if (input.includes('digital divide') || input.includes('数字鸿沟')) {
      return '数字鸿沟是一个重要的社会问题。从文章的描述来看，你认为这个概念指的是什么？为什么技术的发展反而可能加剧不平等？'
    } else {
      return `这是一个很好的问题！让我帮你思考一下。你能先告诉我，关于"${userInput}"，你从文章中了解到了什么吗？我们可以一起分析相关的内容。`
    }
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSendMessage()
    }
  }

  return (
    <Card className="h-full flex flex-col">
      <CardHeader className="pb-3">
        <CardTitle className="text-lg flex items-center gap-2">
          <Bot className="w-5 h-5" />
          AI 助教
        </CardTitle>
      </CardHeader>

      <CardContent className="flex-1 flex flex-col p-3">
        {/* Messages Container */}
        <div className="flex-1 overflow-y-auto space-y-3 mb-4 max-h-96">
          {messages.map((message) => (
            <div
              key={message.id}
              className={cn(
                "flex gap-2",
                message.type === 'user' ? 'flex-row-reverse' : 'flex-row'
              )}
            >
              <div className="flex-shrink-0">
                {message.type === 'ai' ? (
                  <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
                    <Bot className="w-4 h-4 text-primary" />
                  </div>
                ) : (
                  <div className="w-8 h-8 bg-secondary rounded-full flex items-center justify-center">
                    <User className="w-4 h-4" />
                  </div>
                )}
              </div>

              <div
                className={cn(
                  "max-w-[80%] p-3 rounded-lg text-sm leading-relaxed",
                  message.type === 'user'
                    ? 'bg-primary text-primary-foreground'
                    : 'bg-muted'
                )}
              >
                {message.content}
              </div>
            </div>
          ))}

          {isLoading && (
            <div className="flex gap-2">
              <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
                <Bot className="w-4 h-4 text-primary" />
              </div>
              <div className="bg-muted p-3 rounded-lg text-sm">
                <div className="flex space-x-1">
                  <div className="w-2 h-2 bg-gray-500 rounded-full animate-bounce"></div>
                  <div className="w-2 h-2 bg-gray-500 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                  <div className="w-2 h-2 bg-gray-500 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                </div>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Input Area */}
        <div className="flex gap-2">
          <Input
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="有什么问题吗？"
            className="flex-1"
            disabled={isLoading}
          />
          <Button
            onClick={handleSendMessage}
            size="icon"
            disabled={!inputValue.trim() || isLoading}
          >
            <Send className="w-4 h-4" />
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}