import { Sidebar, SidebarContent, SidebarGroup, SidebarGroupContent } from "@/components/ui/sidebar"
import { AcademicSidebar } from "./academic-sidebar"
import { FeatureModeSelector } from "./feature-mode-selector"
import type { AcademicClass, ChatSession, FeatureMode } from "@shared/schema"

interface AppSidebarProps {
  classes: AcademicClass[]
  session: ChatSession
  onSelectionChange: (session: Partial<ChatSession>) => void
  onModeChange: (mode: FeatureMode) => void
}

export function AppSidebar({ classes, session, onSelectionChange, onModeChange }: AppSidebarProps) {
  return (
    <Sidebar>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupContent className="space-y-4 p-4">
            <FeatureModeSelector
              currentMode={session.currentMode}
              onModeChange={onModeChange}
            />
            
            <AcademicSidebar
              classes={classes}
              session={session}
              onSelectionChange={onSelectionChange}
            />
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  )
}