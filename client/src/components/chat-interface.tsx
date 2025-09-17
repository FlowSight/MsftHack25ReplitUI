import { useState, useRef, useEffect } from "react"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Loader2, AlertCircle } from "lucide-react"
import { ChatMessage } from "./chat-message"
import { ChatInput } from "./chat-input"
import { cn } from "@/lib/utils"
import type { ChatMessage as ChatMessageType, ChatSession, FeatureMode } from "@shared/schema"

interface ChatInterfaceProps {
  messages: ChatMessageType[]
  session: ChatSession
  onSendMessage: (message: string) => void
  isLoading?: boolean
  className?: string
}

export function ChatInterface({ 
  messages, 
  session, 
  onSendMessage, 
  isLoading = false,
  className 
}: ChatInterfaceProps) {
  const scrollAreaRef = useRef<HTMLDivElement>(null)
  const [isTyping, setIsTyping] = useState(false)

  // Auto-scroll to bottom when new messages arrive
  useEffect(() => {
    if (scrollAreaRef.current) {
      const scrollContainer = scrollAreaRef.current.querySelector('[data-radix-scroll-area-viewport]')
      if (scrollContainer) {
        scrollContainer.scrollTop = scrollContainer.scrollHeight
      }
    }
  }, [messages])

  // Show typing indicator briefly when loading
  useEffect(() => {
    if (isLoading) {
      setIsTyping(true)
    } else {
      // Clear typing indicator when not loading
      const timer = setTimeout(() => setIsTyping(false), 500)
      return () => clearTimeout(timer)
    }
  }, [isLoading])

  const canSendMessage = session.selectedClass && session.selectedSubject && session.selectedChapter

  const getPlaceholder = () => {
    if (!canSendMessage) {
      return "Please select a class, subject, and chapter first..."
    }
    
    switch (session.currentMode) {
      case "topics":
        return "Ask about important topics in this chapter..."
      case "qa":
        return "Ask any conceptual question about this chapter..."
      case "study_plan":
        return "Request a study plan for this chapter..."
      default:
        return "Type your message..."
    }
  }

  const getModeLabel = (mode: FeatureMode) => {
    switch (mode) {
      case "topics": return "Important Topics"
      case "qa": return "Q&A Mode"
      case "study_plan": return "Study Plan"
      default: return "Chat"
    }
  }

  return (
    <Card className={cn("h-full flex flex-col", className)}>
      <CardContent className="p-0 flex-1 flex flex-col min-h-0">
        {/* Chat Header */}
        <div className="p-4 border-b bg-muted/30">
          <div className="flex items-center justify-between">
            <Badge variant="secondary" className="font-medium">
              {getModeLabel(session.currentMode)}
            </Badge>
            {messages.length > 0 && (
              <div className="text-sm text-muted-foreground">
                {messages.length} message{messages.length !== 1 ? 's' : ''}
              </div>
            )}
          </div>
          
          {!canSendMessage && (
            <Alert className="mt-3">
              <AlertCircle className="h-4 w-4" />
              <AlertDescription className="text-sm">
                Select a class, subject, and chapter from the sidebar to start learning
              </AlertDescription>
            </Alert>
          )}
        </div>

        {/* Messages Area */}
        <ScrollArea className="flex-1 p-4" ref={scrollAreaRef}>
          <div className="space-y-4">
            {messages.length === 0 && canSendMessage && (
              <div className="flex items-center justify-center h-32 text-center">
                <div className="text-muted-foreground">
                  <div className="mb-2">Ready to help you learn!</div>
                  <div className="text-sm">
                    Ask about {session.currentMode === "topics" ? "important topics" : 
                              session.currentMode === "qa" ? "any concept" : 
                              "a study plan"} for your selected chapter.
                  </div>
                </div>
              </div>
            )}
            
            {messages.map((message) => (
              <ChatMessage 
                key={message.id} 
                message={message}
                data-testid={`chat-message-${message.id}`}
              />
            ))}
            
            {/* Typing Indicator */}
            {(isLoading || isTyping) && (
              <div className="flex gap-3 max-w-[85%]">
                <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-primary-foreground text-sm font-medium">
                  AI
                </div>
                <Card className="border">
                  <CardContent className="p-3 flex items-center gap-2">
                    <Loader2 className="h-4 w-4 animate-spin" />
                    <span className="text-sm text-muted-foreground">Thinking...</span>
                  </CardContent>
                </Card>
              </div>
            )}
          </div>
        </ScrollArea>

        {/* Input Area */}
        <div className="p-4 border-t bg-background">
          <ChatInput
            onSendMessage={onSendMessage}
            isLoading={isLoading}
            disabled={!canSendMessage}
            placeholder={getPlaceholder()}
            data-testid="chat-input-main"
          />
        </div>
      </CardContent>
    </Card>
  )
}