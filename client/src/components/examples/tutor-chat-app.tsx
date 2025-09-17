import { TutorChatApp } from "../tutor-chat-app"
import { ThemeProvider } from "../theme-provider"
import type { AcademicClass } from "@shared/schema"

// Mock academic data - TODO: remove mock functionality
const mockClasses: AcademicClass[] = [
  {
    id: "grade-10",
    name: "Grade 10",
    grade: 10,
    subjects: [
      {
        id: "biology",
        name: "Biology",
        chapters: [
          { id: "ch1", name: "Life Processes", description: "Understanding basic life processes in living organisms" },
          { id: "ch2", name: "Control and Coordination", description: "Nervous and hormonal control in animals and plants" },
          { id: "ch3", name: "Heredity and Evolution", description: "Genetics, heredity, and evolutionary processes" },
          { id: "ch4", name: "Light - Reflection and Refraction", description: "Properties and behavior of light" },
          { id: "ch5", name: "Photosynthesis", description: "How plants make their own food using light energy" }
        ]
      },
      {
        id: "chemistry",
        name: "Chemistry", 
        chapters: [
          { id: "ch1", name: "Chemical Reactions and Equations", description: "Balancing chemical equations and reaction types" },
          { id: "ch2", name: "Acids, Bases and Salts", description: "Properties and reactions of acids, bases, and salts" },
          { id: "ch3", name: "Metals and Non-metals", description: "Physical and chemical properties of metals and non-metals" }
        ]
      }
    ]
  },
  {
    id: "grade-11", 
    name: "Grade 11",
    grade: 11,
    subjects: [
      {
        id: "physics",
        name: "Physics",
        chapters: [
          { id: "ch1", name: "Motion in a Straight Line", description: "Kinematics and equations of motion" },
          { id: "ch2", name: "Motion in a Plane", description: "Projectile motion and circular motion" }
        ]
      }
    ]
  }
]

export default function TutorChatAppExample() {
  return (
    <ThemeProvider defaultTheme="light">
      <div className="h-screen">
        <TutorChatApp classes={mockClasses} />
      </div>
    </ThemeProvider>
  )
}