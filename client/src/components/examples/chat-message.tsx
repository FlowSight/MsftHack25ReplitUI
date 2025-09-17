import { ChatMessage } from "../chat-message"
import type { ChatMessage as ChatMessageType } from "@shared/schema"

const sampleMessages: ChatMessageType[] = [
  {
    id: "1",
    sessionId: "sample",
    sender: "user",
    content: "What are the important topics in Chapter 5: Photosynthesis?",
    messageType: "topics",
    metadata: {
      className: "Grade 10 Biology",
      subjectName: "Biology",
      chapterName: "Photosynthesis"
    },
    timestamp: new Date("2024-01-15T10:30:00Z")
  },
  {
    id: "2", 
    sessionId: "sample",
    sender: "agent",
    content: "Here are the most important topics in Photosynthesis, ranked by importance:\n\n1. **Light-dependent reactions** - Understanding how chlorophyll captures light energy\n2. **Calvin Cycle (Light-independent reactions)** - How CO2 is converted to glucose\n3. **Chloroplast structure** - Where photosynthesis occurs\n4. **Factors affecting photosynthesis** - Light intensity, temperature, CO2 concentration\n5. **Overall equation and significance** - 6CO2 + 6H2O + light energy → C6H12O6 + 6O2",
    messageType: "topics",
    metadata: {
      className: "Grade 10 Biology",
      subjectName: "Biology", 
      chapterName: "Photosynthesis"
    },
    timestamp: new Date("2024-01-15T10:30:15Z")
  }
]

export default function ChatMessageExample() {
  return (
    <div className="p-4 space-y-4 bg-background max-w-2xl">
      {sampleMessages.map((message) => (
        <ChatMessage key={message.id} message={message} />
      ))}
    </div>
  )
}