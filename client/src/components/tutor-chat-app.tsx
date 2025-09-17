import { useState } from "react"
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar"
import { AppSidebar } from "@/components/app-sidebar"
import { ChatInterface } from "./chat-interface"
import { ThemeToggle } from "./theme-toggle"
import { Button } from "@/components/ui/button"
import { RotateCcw, Sparkles, Zap } from "lucide-react"
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query"
import { apiRequest } from "@/lib/queryClient"
import type { ChatMessage, ChatSession, AcademicClass, FeatureMode } from "@shared/schema"

interface TutorChatAppProps {
  classes: AcademicClass[]
}

export function TutorChatApp({ classes }: TutorChatAppProps) {
  const [sessionId] = useState(() => `session-${Date.now()}`)
  const [session, setSession] = useState<ChatSession>({
    id: sessionId,
    currentMode: "topics"
  })
  
  const queryClient = useQueryClient()

  // Query for chat messages
  const { data: messages = [], isLoading: isLoadingMessages } = useQuery({
    queryKey: ['/api/chat', sessionId, 'messages'],
    enabled: !!sessionId,
  })

  // Mutation for sending messages
  const sendMessageMutation = useMutation({
    mutationFn: async (messageData: any) => {
      return apiRequest(`/api/chat/${sessionId}/messages`, {
        method: 'POST',
        body: JSON.stringify(messageData),
        headers: {
          'Content-Type': 'application/json',
        },
      })
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/chat', sessionId, 'messages'] })
    },
  })

  const handleSelectionChange = (updates: Partial<ChatSession>) => {
    console.log("Session updated:", updates)
    setSession(prev => ({ ...prev, ...updates }))
  }

  const handleModeChange = (mode: FeatureMode) => {
    console.log("Mode changed to:", mode)
    setSession(prev => ({ ...prev, currentMode: mode }))
  }

  const handleSendMessage = (content: string) => {
    if (!session.selectedClass || !session.selectedSubject || !session.selectedChapter) {
      return
    }

    const messageData = {
      content,
      sender: "user",
      messageType: session.currentMode,
      metadata: {
        className: classes.find(c => c.id === session.selectedClass)?.name,
        subjectName: classes.find(c => c.id === session.selectedClass)?.subjects.find(s => s.id === session.selectedSubject)?.name,
        chapterName: classes.find(c => c.id === session.selectedClass)?.subjects.find(s => s.id === session.selectedSubject)?.chapters.find(ch => ch.id === session.selectedChapter)?.name
      }
    }

    sendMessageMutation.mutate(messageData)
  }

  const handleResetChat = () => {
    // Reset by creating a new session ID
    window.location.reload()
  }

  const getClassName = (classId?: string) => {
    return classes.find(c => c.id === classId)?.name
  }

  const getSubjectName = (subjectId?: string) => {
    if (!session.selectedClass || !subjectId) return undefined
    return classes.find(c => c.id === session.selectedClass)?.subjects.find(s => s.id === subjectId)?.name
  }

  const getChapterName = (chapterId?: string, subjectId?: string) => {
    if (!session.selectedClass || !subjectId || !chapterId) return undefined
    return classes.find(c => c.id === session.selectedClass)?.subjects.find(s => s.id === subjectId)?.chapters.find(ch => ch.id === chapterId)?.name
  }

  // Sidebar width for tutor application  
  const style = {
    "--sidebar-width": "20rem",       // 320px for better content
    "--sidebar-width-icon": "4rem",   // default icon width
  }

  return (
    <SidebarProvider style={style as React.CSSProperties}>
      <div className="flex h-screen w-full">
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
                onClick={handleResetChat}
                data-testid="button-reset-chat"
              >
                <RotateCcw className="h-4 w-4 mr-2" />
                Reset Chat
              </Button>
              <ThemeToggle />
            </div>
          </header>
          
          {/* Main Chat Area */}
          <div className="flex-1 min-h-0">
            <ChatInterface 
              messages={messages}
              session={session}
              onSendMessage={handleSendMessage}
              isLoading={isLoadingMessages || sendMessageMutation.isPending}
            />
          </div>
        </div>
      </div>
    </SidebarProvider>
  )
}