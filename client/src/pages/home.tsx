import { TutorChatApp } from "@/components/tutor-chat-app"
import { ThemeProvider } from "@/components/theme-provider"
import type { AcademicClass } from "@shared/schema"

// Mock academic data - TODO: remove mock functionality when integrating with real backend
const academicClasses: AcademicClass[] = [
  {
    id: "grade-8",
    name: "Grade 8",
    grade: 8,
    subjects: [
      {
        id: "math",
        name: "Mathematics",
        chapters: [
          { id: "ch1", name: "Rational Numbers", description: "Introduction to rational numbers and their properties" },
          { id: "ch2", name: "Linear Equations", description: "Solving linear equations in one variable" },
          { id: "ch3", name: "Quadrilaterals", description: "Properties and theorems of quadrilaterals" }
        ]
      },
      {
        id: "science",
        name: "Science",
        chapters: [
          { id: "ch1", name: "Crop Production", description: "Modern farming techniques and crop management" },
          { id: "ch2", name: "Microorganisms", description: "Useful and harmful microorganisms" }
        ]
      }
    ]
  },
  {
    id: "grade-9",
    name: "Grade 9",
    grade: 9,
    subjects: [
      {
        id: "math",
        name: "Mathematics",
        chapters: [
          { id: "ch1", name: "Number Systems", description: "Real numbers and their decimal expansions" },
          { id: "ch2", name: "Polynomials", description: "Introduction to polynomials and algebraic identities" },
          { id: "ch3", name: "Coordinate Geometry", description: "Cartesian plane and plotting points" }
        ]
      },
      {
        id: "science",
        name: "Science",
        chapters: [
          { id: "ch1", name: "Matter in Our Surroundings", description: "States of matter and particle nature" },
          { id: "ch2", name: "Is Matter Pure?", description: "Mixtures, compounds, and elements" }
        ]
      }
    ]
  },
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
      },
      {
        id: "math",
        name: "Mathematics",
        chapters: [
          { id: "ch1", name: "Real Numbers", description: "Euclid's division lemma and fundamental theorem of arithmetic" },
          { id: "ch2", name: "Polynomials", description: "Relationship between zeros and coefficients" },
          { id: "ch3", name: "Pair of Linear Equations", description: "Solving systems of linear equations" }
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
          { id: "ch2", name: "Motion in a Plane", description: "Projectile motion and circular motion" },
          { id: "ch3", name: "Laws of Motion", description: "Newton's laws and their applications" }
        ]
      },
      {
        id: "chemistry",
        name: "Chemistry",
        chapters: [
          { id: "ch1", name: "Some Basic Concepts", description: "Atomic and molecular masses, mole concept" },
          { id: "ch2", name: "Structure of Atom", description: "Bohr model and quantum numbers" }
        ]
      }
    ]
  }
]

export default function Home() {
  return (
    <ThemeProvider defaultTheme="system">
      <TutorChatApp classes={academicClasses} />
    </ThemeProvider>
  )
}