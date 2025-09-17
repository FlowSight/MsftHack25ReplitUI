import { BookOpen, Brain, Calendar } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { cn } from "@/lib/utils"
import type { FeatureMode } from "@shared/schema"

interface FeatureModeProps {
  currentMode: FeatureMode
  onModeChange: (mode: FeatureMode) => void
  disabled?: boolean
  className?: string
}

const modes = [
  {
    id: "topics" as FeatureMode,
    label: "Important Topics",
    description: "Get ranked key topics from any chapter",
    icon: BookOpen,
    placeholder: "What are the important topics in Chapter 5: Photosynthesis?"
  },
  {
    id: "qa" as FeatureMode,
    label: "Conceptual Q&A",
    description: "Ask questions about concepts and get detailed answers",
    icon: Brain,
    placeholder: "How does photosynthesis convert light energy into chemical energy?"
  },
  {
    id: "study_plan" as FeatureMode,
    label: "Study Plan",
    description: "Get personalized study plans for any chapter",
    icon: Calendar,
    placeholder: "Create a 2-week study plan for mastering Photosynthesis"
  }
] as const

export function FeatureModeSelector({ 
  currentMode, 
  onModeChange, 
  disabled = false, 
  className 
}: FeatureModeProps) {
  return (
    <Card className={cn("", className)}>
      <CardHeader className="pb-3">
        <h3 className="font-semibold">Learning Mode</h3>
        <p className="text-sm text-muted-foreground">
          Choose how you want to interact with your selected content
        </p>
      </CardHeader>
      
      <CardContent className="p-3 pt-0">
        <div className="grid gap-2">
          {modes.map((mode) => {
            const Icon = mode.icon
            const isSelected = currentMode === mode.id
            
            return (
              <Button
                key={mode.id}
                variant={isSelected ? "default" : "outline"}
                className={cn(
                  "w-full justify-start gap-3 h-auto p-3",
                  isSelected && "ring-2 ring-primary/20"
                )}
                onClick={() => onModeChange(mode.id)}
                disabled={disabled}
                data-testid={`button-mode-${mode.id}`}
              >
                <Icon className="h-4 w-4 shrink-0" />
                <div className="text-left">
                  <div className="font-medium">{mode.label}</div>
                  <div className={cn(
                    "text-xs",
                    isSelected ? "text-primary-foreground/80" : "text-muted-foreground"
                  )}>
                    {mode.description}
                  </div>
                </div>
              </Button>
            )
          })}
        </div>
        
        {currentMode && (
          <div className="mt-4 p-3 bg-muted/50 rounded-md">
            <div className="text-xs font-medium text-muted-foreground mb-1">
              Example prompt:
            </div>
            <div className="text-sm italic">
              "{modes.find(m => m.id === currentMode)?.placeholder}"
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  )
}