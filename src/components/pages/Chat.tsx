import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Send, Paperclip } from "lucide-react"

interface Message {
  id: number
  text: string
  isUser: boolean
  timestamp: Date
}

const Chat = () => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      text: "Hello! I'm your VaxHub AI assistant. I can help you with vaccine information, scheduling appointments, and answering your health questions. How can I assist you today?",
      isUser: false,
      timestamp: new Date()
    }
  ])
  const [inputMessage, setInputMessage] = useState("")

  const suggestedQuestions = [
    {
      title: "Teach me",
      subtitle: "about COVID-19 vaccines"
    },
    {
      title: "Create a schedule",
      subtitle: "for my family's vaccinations"
    },
    {
      title: "Help me understand",
      subtitle: "vaccine side effects"
    },
    {
      title: "Explain how",
      subtitle: "mRNA vaccines work"
    }
  ]

  const handleSendMessage = () => {
    if (inputMessage.trim()) {
      const newMessage: Message = {
        id: messages.length + 1,
        text: inputMessage,
        isUser: true,
        timestamp: new Date()
      }
      
      setMessages([...messages, newMessage])
      setInputMessage("")
      
      // Simulate AI response
      setTimeout(() => {
        const aiResponse: Message = {
          id: messages.length + 2,
          text: "Thank you for your question! I'm processing your request about vaccines. This is a simulated response - in a real implementation, this would connect to an AI service to provide accurate medical information.",
          isUser: false,
          timestamp: new Date()
        }
        setMessages(prev => [...prev, aiResponse])
      }, 1000)
    }
  }

  const handleSuggestedQuestion = (question: string) => {
    setInputMessage(question)
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSendMessage()
    }
  }

  return (
    <main className="bg-gray-50 flex flex-col py-8">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-4 md:px-8 py-6 flex-shrink-0">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">VaxHub AI Assistant</h1>
          <p className="text-gray-600">Get instant answers about vaccines, health information, and appointment scheduling</p>
        </div>
      </div>

      {/* Chat Container - Horizontal Layout */}
      <div className="flex max-w-7xl mx-auto w-full h-[750px] gap-6 px-4 md:px-8 py-6">
        {/* Messages Area */}
        <div className="flex-1 flex flex-col bg-white rounded-2xl border border-gray-200 shadow-sm">
          <div className="flex-1 p-6 overflow-y-auto">
            <div className="space-y-6">
              {messages.map((message) => (
                <div key={message.id} className={`flex ${message.isUser ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-lg ${message.isUser ? 'bg-primary text-white' : 'bg-gray-100 border border-gray-200'} rounded-2xl px-6 py-4 shadow-sm`}>
                    <p className={`${message.isUser ? 'text-white' : 'text-gray-800'} leading-relaxed`}>
                      {message.text}
                    </p>
                    <p className={`text-xs mt-2 ${message.isUser ? 'text-white/70' : 'text-gray-500'}`}>
                      {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Input Area - Inside Messages Container */}
          <div className="border-t border-gray-200 p-6 flex-shrink-0">
            <div className="flex items-end gap-3">
              <button className="p-3 text-gray-500 hover:text-gray-700 transition-colors">
                <Paperclip className="w-5 h-5" />
              </button>
              
              <div className="flex-1 relative">
                <textarea
                  value={inputMessage}
                  onChange={(e) => setInputMessage(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder="Send a message..."
                  className="w-full px-4 py-3 pr-12 bg-gray-100 border border-gray-200 rounded-2xl resize-none focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent placeholder-gray-500"
                  rows={1}
                  style={{ minHeight: '48px', maxHeight: '120px' }}
                />
              </div>

              <Button
                onClick={handleSendMessage}
                disabled={!inputMessage.trim()}
                className="p-3 bg-primary hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed rounded-2xl"
              >
                <Send className="w-5 h-5 text-white" />
              </Button>
            </div>
          </div>
        </div>

        {/* Suggested Questions - Side Panel */}
        <div className="w-80 flex-shrink-0">
          <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Suggested Questions</h3>
            <div className="space-y-3">
              {suggestedQuestions.map((question, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSuggestedQuestion(`${question.title} ${question.subtitle}`)}
                  className="w-full text-left p-4 bg-gray-50 border border-gray-200 rounded-xl hover:border-primary hover:shadow-md transition-all duration-200"
                >
                  <h4 className="font-medium text-gray-900 mb-1 text-sm">{question.title}</h4>
                  <p className="text-gray-600 text-xs">{question.subtitle}</p>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}

export default Chat