import { BookOpen, Brain, Calendar, Lightbulb, Target, Rocket } from "lucide-react"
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
    icon: Target,
    color: "from-orange-500 to-red-500",
    bgColor: "from-orange-500/10 to-red-500/10",
    placeholder: "What are the important topics in Chapter 5: Photosynthesis?"
  },
  {
    id: "qa" as FeatureMode,
    label: "Conceptual Q&A",
    description: "Ask questions about concepts and get detailed answers",
    icon: Lightbulb,
    color: "from-blue-500 to-cyan-500",
    bgColor: "from-blue-500/10 to-cyan-500/10",
    placeholder: "How does photosynthesis convert light energy into chemical energy?"
  },
  {
    id: "study_plan" as FeatureMode,
    label: "Study Plan",
    description: "Get personalized study plans for any chapter",
    icon: Rocket,
    color: "from-green-500 to-emerald-500",
    bgColor: "from-green-500/10 to-emerald-500/10",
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
      <CardHeader className="pb-3 bg-gradient-to-r from-indigo-500/10 to-purple-500/10 rounded-t-lg">
        <h3 className="font-semibold bg-gradient-to-r from-indigo-600 to-purple-600 dark:from-indigo-400 dark:to-purple-400 bg-clip-text text-transparent">Learning Mode</h3>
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
                  "w-full justify-start gap-3 h-auto p-3 relative overflow-hidden",
                  isSelected && `bg-gradient-to-r ${mode.bgColor} border-transparent ring-2 ring-primary/20`
                )}
                onClick={() => onModeChange(mode.id)}
                disabled={disabled}
                data-testid={`button-mode-${mode.id}`}
              >
                <div className={cn(
                  "p-1.5 rounded-full",
                  isSelected ? `bg-gradient-to-r ${mode.color}` : "bg-muted"
                )}>
                  <Icon className={cn(
                    "h-4 w-4 shrink-0",
                    isSelected ? "text-white" : "text-muted-foreground"
                  )} />
                </div>
                <div className="text-left">
                  <div className={cn(
                    "font-medium",
                    isSelected && `bg-gradient-to-r ${mode.color} bg-clip-text text-transparent`
                  )}>{mode.label}</div>
                  <div className={cn(
                    "text-xs",
                    isSelected ? "text-foreground/70" : "text-muted-foreground"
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