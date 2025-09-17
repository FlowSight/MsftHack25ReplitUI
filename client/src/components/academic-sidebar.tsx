import { useState } from "react"
import { ChevronDown, ChevronRight, GraduationCap, BookOpen, FileText, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible"
import { cn } from "@/lib/utils"
import type { AcademicClass, ChatSession } from "@shared/schema"

interface AcademicSidebarProps {
  classes: AcademicClass[]
  session: ChatSession
  onSelectionChange: (session: Partial<ChatSession>) => void
  className?: string
}

export function AcademicSidebar({ 
  classes, 
  session, 
  onSelectionChange, 
  className 
}: AcademicSidebarProps) {
  const [expandedClasses, setExpandedClasses] = useState<Set<string>>(new Set())
  const [expandedSubjects, setExpandedSubjects] = useState<Set<string>>(new Set())

  const toggleClass = (classId: string) => {
    const newExpanded = new Set(expandedClasses)
    if (newExpanded.has(classId)) {
      newExpanded.delete(classId)
    } else {
      newExpanded.add(classId)
    }
    setExpandedClasses(newExpanded)
  }

  const toggleSubject = (subjectId: string) => {
    const newExpanded = new Set(expandedSubjects)
    if (newExpanded.has(subjectId)) {
      newExpanded.delete(subjectId)
    } else {
      newExpanded.add(subjectId)
    }
    setExpandedSubjects(newExpanded)
  }

  const selectClass = (classId: string) => {
    onSelectionChange({
      selectedClass: classId,
      selectedSubject: undefined,
      selectedChapter: undefined
    })
  }

  const selectSubject = (subjectId: string) => {
    onSelectionChange({
      ...session,
      selectedSubject: subjectId,
      selectedChapter: undefined
    })
  }

  const selectChapter = (chapterId: string) => {
    onSelectionChange({
      ...session,
      selectedChapter: chapterId
    })
  }

  const selectedClass = classes.find(c => c.id === session.selectedClass)
  const selectedSubject = selectedClass?.subjects.find(s => s.id === session.selectedSubject)

  return (
    <Card className={cn("h-full", className)}>
      <CardHeader className="pb-3 bg-gradient-to-r from-purple-500/10 to-pink-500/10 rounded-t-lg">
        <div className="flex items-center gap-2">
          <div className="relative">
            <GraduationCap className="h-5 w-5 text-purple-600 dark:text-purple-400" />
            <Sparkles className="h-3 w-3 text-yellow-500 absolute -top-1 -right-1" />
          </div>
          <h3 className="font-semibold bg-gradient-to-r from-purple-600 to-pink-600 dark:from-purple-400 dark:to-pink-400 bg-clip-text text-transparent">Academic Content</h3>
        </div>
        
        {session.selectedClass && session.selectedSubject && session.selectedChapter && (
          <Badge className="w-fit text-xs bg-gradient-to-r from-emerald-500/20 to-teal-500/20 text-emerald-700 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800">
            ✅ {selectedClass?.name} • {selectedSubject?.name} • {selectedSubject?.chapters.find(c => c.id === session.selectedChapter)?.name}
          </Badge>
        )}
      </CardHeader>
      
      <CardContent className="p-3 pt-0">
        <div className="space-y-2">
          {classes.map((academicClass) => (
            <Collapsible 
              key={academicClass.id}
              open={expandedClasses.has(academicClass.id)}
              onOpenChange={() => toggleClass(academicClass.id)}
            >
              <CollapsibleTrigger asChild>
                <Button
                  variant="ghost"
                  className={cn(
                    "w-full justify-start gap-2 h-auto p-2",
                    session.selectedClass === academicClass.id && "bg-primary/10 text-primary"
                  )}
                  onClick={() => selectClass(academicClass.id)}
                  data-testid={`button-class-${academicClass.id}`}
                >
                  {expandedClasses.has(academicClass.id) ? (
                    <ChevronDown className="h-4 w-4" />
                  ) : (
                    <ChevronRight className="h-4 w-4" />
                  )}
                  <GraduationCap className="h-4 w-4" />
                  <div className="text-left">
                    <div className="font-medium">{academicClass.name}</div>
                    <div className="text-xs text-muted-foreground">
                      Grade {academicClass.grade} • {academicClass.subjects.length} subjects
                    </div>
                  </div>
                </Button>
              </CollapsibleTrigger>
              
              <CollapsibleContent className="ml-6 mt-1 space-y-1">
                {academicClass.subjects.map((subject) => (
                  <Collapsible
                    key={subject.id}
                    open={expandedSubjects.has(subject.id)}
                    onOpenChange={() => toggleSubject(subject.id)}
                  >
                    <CollapsibleTrigger asChild>
                      <Button
                        variant="ghost"
                        className={cn(
                          "w-full justify-start gap-2 h-auto p-2",
                          session.selectedSubject === subject.id && "bg-secondary text-secondary-foreground"
                        )}
                        onClick={() => selectSubject(subject.id)}
                        data-testid={`button-subject-${subject.id}`}
                      >
                        {expandedSubjects.has(subject.id) ? (
                          <ChevronDown className="h-3 w-3" />
                        ) : (
                          <ChevronRight className="h-3 w-3" />
                        )}
                        <BookOpen className="h-3 w-3" />
                        <div className="text-left">
                          <div className="text-sm font-medium">{subject.name}</div>
                          <div className="text-xs text-muted-foreground">
                            {subject.chapters.length} chapters
                          </div>
                        </div>
                      </Button>
                    </CollapsibleTrigger>
                    
                    <CollapsibleContent className="ml-6 mt-1 space-y-1">
                      {subject.chapters.map((chapter) => (
                        <Button
                          key={chapter.id}
                          variant="ghost"
                          className={cn(
                            "w-full justify-start gap-2 h-auto p-2",
                            session.selectedChapter === chapter.id && "bg-accent text-accent-foreground"
                          )}
                          onClick={() => selectChapter(chapter.id)}
                          data-testid={`button-chapter-${chapter.id}`}
                        >
                          <FileText className="h-3 w-3" />
                          <div className="text-left">
                            <div className="text-sm">{chapter.name}</div>
                            {chapter.description && (
                              <div className="text-xs text-muted-foreground line-clamp-2">
                                {chapter.description}
                              </div>
                            )}
                          </div>
                        </Button>
                      ))}
                    </CollapsibleContent>
                  </Collapsible>
                ))}
              </CollapsibleContent>
            </Collapsible>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}