import { ChatInput } from "../chat-input"
import { useState } from "react"

export default function ChatInputExample() {
  const [isLoading, setIsLoading] = useState(false)

  const handleSendMessage = (message: string) => {
    console.log("Message sent:", message)
    setIsLoading(true)
    // Simulate processing
    setTimeout(() => setIsLoading(false), 2000)
  }

  return (
    <div className="p-4 bg-background">
      <div className="max-w-2xl">
        <ChatInput 
          onSendMessage={handleSendMessage}
          isLoading={isLoading}
          placeholder="Ask about important topics, concepts, or request a study plan..."
        />
      </div>
    </div>
  )
}