import { useState } from "react"
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar"
import { AppSidebar } from "@/components/app-sidebar"
import { ChatInterface } from "./chat-interface"
import { ThemeToggle } from "./theme-toggle"
import { Button } from "@/components/ui/button"
import { RotateCcw, Sparkles, Zap } from "lucide-react"
import type { ChatMessage, ChatSession, AcademicClass, FeatureMode } from "@shared/schema"

interface TutorChatAppProps {
  classes: AcademicClass[]
}

export function TutorChatApp({ classes }: TutorChatAppProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([])
  const [session, setSession] = useState<ChatSession>({
    currentMode: "topics"
  })
  const [isLoading, setIsLoading] = useState(false)

  const handleSelectionChange = (updates: Partial<ChatSession>) => {
    console.log("Session updated:", updates) // TODO: remove mock functionality
    setSession(prev => ({ ...prev, ...updates }))
  }

  const handleModeChange = (mode: FeatureMode) => {
    console.log("Mode changed to:", mode) // TODO: remove mock functionality
    setSession(prev => ({ ...prev, currentMode: mode }))
  }

  const handleSendMessage = (content: string) => {
    if (!session.selectedClass || !session.selectedSubject || !session.selectedChapter) {
      return
    }

    // Create user message
    const userMessage: ChatMessage = {
      id: `user-${Date.now()}`,
      sessionId: "current",
      sender: "user",
      content,
      messageType: session.currentMode,
      metadata: {
        className: classes.find(c => c.id === session.selectedClass)?.name,
        subjectName: classes.find(c => c.id === session.selectedClass)?.subjects.find(s => s.id === session.selectedSubject)?.name,
        chapterName: classes.find(c => c.id === session.selectedClass)?.subjects.find(s => s.id === session.selectedSubject)?.chapters.find(ch => ch.id === session.selectedChapter)?.name
      },
      timestamp: new Date()
    }

    setMessages(prev => [...prev, userMessage])
    setIsLoading(true)

    // Simulate AI response - TODO: remove mock functionality and integrate with real backend
    setTimeout(() => {
      const mockResponses = {
        topics: "Here are the most important topics for this chapter, ranked by importance:\\n\\n1. **Core Concept A** - Fundamental understanding required\\n2. **Key Process B** - Essential for problem-solving\\n3. **Important Formula C** - Used in calculations\\n4. **Critical Theory D** - Foundation for advanced topics\\n5. **Practical Application E** - Real-world relevance",
        qa: "Great question! Let me explain this concept in detail:\\n\\n**Core Explanation:**\\nThe concept you're asking about involves several key components that work together...\\n\\n**Key Points:**\\n• Point 1: Foundation principle\\n• Point 2: How it works\\n• Point 3: Why it matters\\n\\n**Example:**\\nImagine this scenario that demonstrates the concept in action...",
        study_plan: "Here's a personalized study plan for mastering this chapter:\\n\\n**Week 1: Foundation Building**\\n• Day 1-2: Read chapter overview and key concepts\\n• Day 3-4: Practice basic problems\\n• Day 5: Review and self-assessment\\n\\n**Week 2: Deep Dive & Practice**\\n• Day 1-2: Advanced topics and applications\\n• Day 3-4: Solve complex problems\\n• Day 5: Mock test and final review\\n\\n**Daily Tips:**\\n- Spend 30-45 minutes per session\\n- Take notes on key formulas\\n- Practice explaining concepts out loud"
      }

      const agentMessage: ChatMessage = {
        id: `agent-${Date.now()}`,
        sessionId: "current", 
        sender: "agent",
        content: mockResponses[session.currentMode],
        messageType: session.currentMode,
        metadata: userMessage.metadata,
        timestamp: new Date()
      }

      setMessages(prev => [...prev, agentMessage])
      setIsLoading(false)
    }, 1500 + Math.random() * 1000) // Realistic response time
  }

  const handleNewChat = () => {
    console.log("Starting new chat") // TODO: remove mock functionality
    setMessages([])
  }

  const sidebarStyle = {
    "--sidebar-width": "24rem", // 384px for better content
    "--sidebar-width-icon": "4rem",
  }

  return (
    <SidebarProvider style={sidebarStyle as React.CSSProperties}>
      <div className="flex h-screen w-full bg-background">
        <AppSidebar 
          classes={classes}
          session={session}
          onSelectionChange={handleSelectionChange}
          onModeChange={handleModeChange}
        />
        
        <div className="flex flex-col flex-1 min-w-0">
          {/* Header */}
          <header className="flex items-center justify-between p-4 border-b bg-gradient-to-r from-purple-500/5 via-blue-500/5 to-emerald-500/5 backdrop-blur supports-[backdrop-filter]:bg-background/60">
            <div className="flex items-center gap-3">
              <SidebarTrigger data-testid="button-sidebar-toggle" />
              <div className="relative">
                <div className="flex items-center gap-2">
                  <div className="relative">
                    <Zap className="h-6 w-6 text-yellow-500" />
                    <Sparkles className="h-3 w-3 text-purple-500 absolute -top-1 -right-1 animate-pulse" />
                  </div>
                  <h1 className="font-bold text-xl bg-gradient-to-r from-purple-600 via-blue-600 to-emerald-600 dark:from-purple-400 dark:via-blue-400 dark:to-emerald-400 bg-clip-text text-transparent">Personal Tutor Agent</h1>
                </div>
                <p className="text-sm text-muted-foreground ml-8">
                  Your AI-powered learning buddy! 🚀
                </p>
              </div>
            </div>
            
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={handleNewChat}
                disabled={messages.length === 0}
                data-testid="button-new-chat"
              >
                <RotateCcw className="h-4 w-4 mr-2" />
                New Chat
              </Button>
              <ThemeToggle />
            </div>
          </header>

          {/* Main Chat Area */}
          <main className="flex-1 p-4 min-h-0">
            <ChatInterface
              messages={messages}
              session={session}
              onSendMessage={handleSendMessage}
              isLoading={isLoading}
              className="h-full"
            />
          </main>
        </div>
      </div>
    </SidebarProvider>
  )
}