import { cn } from "@/lib/utils"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { BookOpen, Brain, Calendar, User } from "lucide-react"
import type { ChatMessage, FeatureMode } from "@shared/schema"

interface ChatMessageProps {
  message: ChatMessage
  className?: string
}

const getMessageIcon = (messageType: FeatureMode) => {
  switch (messageType) {
    case "topics":
      return <BookOpen className="h-3 w-3" />
    case "qa":
      return <Brain className="h-3 w-3" />
    case "study_plan":
      return <Calendar className="h-3 w-3" />
    default:
      return null
  }
}

const getMessageTypeLabel = (messageType: FeatureMode) => {
  switch (messageType) {
    case "topics":
      return "Important Topics"
    case "qa":
      return "Q&A"
    case "study_plan":
      return "Study Plan"
    default:
      return "General"
  }
}

export function ChatMessage({ message, className }: ChatMessageProps) {
  const isUser = message.sender === "user"
  const isAgent = message.sender === "agent"

  return (
    <div 
      className={cn(
        "flex gap-3 max-w-[85%]",
        isUser && "ml-auto flex-row-reverse",
        className
      )}
      data-testid={`message-${message.sender}-${message.id}`}
    >
      <Avatar className="h-8 w-8 shrink-0">
        <AvatarImage src={isUser ? undefined : "/agent-avatar.png"} />
        <AvatarFallback className={isAgent ? "bg-primary text-primary-foreground" : undefined}>
          {isUser ? <User className="h-4 w-4" /> : "AI"}
        </AvatarFallback>
      </Avatar>

      <div className={cn("flex flex-col gap-1", isUser && "items-end")}>
        {message.messageType !== "general" && (
          <Badge variant="secondary" className="w-fit text-xs">
            {getMessageIcon(message.messageType as FeatureMode)}
            <span className="ml-1">{getMessageTypeLabel(message.messageType as FeatureMode)}</span>
          </Badge>
        )}
        
        <Card className={cn(
          "border shadow-sm",
          isUser && "bg-primary text-primary-foreground border-primary"
        )}>
          <CardContent className="p-3">
            <div className="whitespace-pre-wrap text-sm leading-relaxed">
              {message.content}
            </div>
            
            {message.metadata && typeof message.metadata === 'object' && (
              <div className="mt-2 pt-2 border-t border-border/50">
                <div className="text-xs opacity-70">
                  {(() => {
                    const meta = message.metadata as Record<string, unknown>
                    return (
                      <>
                        {'className' in meta && meta.className && (
                          <span>Class: {String(meta.className)}</span>
                        )}
                        {'subjectName' in meta && meta.subjectName && (
                          <span className="ml-2">Subject: {String(meta.subjectName)}</span>
                        )}
                        {'chapterName' in meta && meta.chapterName && (
                          <span className="ml-2">Chapter: {String(meta.chapterName)}</span>
                        )}
                      </>
                    )
                  })()}
                </div>
              </div>
            )}
          </CardContent>
        </Card>
        
        <span className="text-xs text-muted-foreground px-1">
          {new Date(message.timestamp).toLocaleTimeString([], { 
            hour: '2-digit', 
            minute: '2-digit' 
          })}
        </span>
      </div>
    </div>
  )
}