import { TutorChatApp } from "@/components/tutor-chat-app"
import { ThemeProvider } from "@/components/theme-provider"
import { useQuery } from "@tanstack/react-query"
import type { AcademicClass } from "@shared/schema"


export default function Home() {
  const { data: classes, isLoading } = useQuery({
    queryKey: ['/api/academic/classes'],
    staleTime: 1000 * 60 * 5, // 5 minutes
  });

  if (isLoading) {
    return (
      <ThemeProvider defaultTheme="system">
        <div className="flex items-center justify-center min-h-screen">
          <div className="text-center space-y-4">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-500 mx-auto"></div>
            <p className="text-muted-foreground">Loading your learning journey... 🚀</p>
          </div>
        </div>
      </ThemeProvider>
    );
  }

  return (
    <ThemeProvider defaultTheme="system">
      <TutorChatApp classes={classes as any[] || []} />
    </ThemeProvider>
  )
}