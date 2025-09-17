import { ChatInterface } from "../chat-interface"
import type { ChatMessage, ChatSession } from "@shared/schema"

const mockMessages: ChatMessage[] = [
  {
    id: "1",
    sessionId: "example",
    sender: "user",
    content: "What are the important topics in Photosynthesis?",
    messageType: "topics",
    metadata: {
      className: "Grade 10",
      subjectName: "Biology",
      chapterName: "Photosynthesis"
    },
    timestamp: new Date("2024-01-15T10:30:00Z")
  },
  {
    id: "2",
    sessionId: "example", 
    sender: "agent",
    content: "Here are the most important topics in Photosynthesis, ranked by importance:\\n\\n1. **Light-dependent reactions** - Understanding how chlorophyll captures light energy\\n2. **Calvin Cycle (Light-independent reactions)** - How CO2 is converted to glucose\\n3. **Chloroplast structure** - Where photosynthesis occurs\\n4. **Factors affecting photosynthesis** - Light intensity, temperature, CO2 concentration\\n5. **Overall equation and significance** - 6CO2 + 6H2O + light energy → C6H12O6 + 6O2",
    messageType: "topics",
    metadata: {
      className: "Grade 10",
      subjectName: "Biology",
      chapterName: "Photosynthesis"
    },
    timestamp: new Date("2024-01-15T10:30:15Z")
  }
]

const mockSession: ChatSession = {
  selectedClass: "grade-10",
  selectedSubject: "biology",
  selectedChapter: "ch5",
  currentMode: "topics"
}

export default function ChatInterfaceExample() {
  const handleSendMessage = (message: string) => {
    console.log("Sending message:", message)
  }

  return (
    <div className="h-96 max-w-2xl bg-background">
      <ChatInterface
        messages={mockMessages}
        session={mockSession}
        onSendMessage={handleSendMessage}
        isLoading={false}
      />
    </div>
  )
}