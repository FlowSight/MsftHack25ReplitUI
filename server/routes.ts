import type { Express } from "express";
import { createServer, type Server } from "http";
import { Router } from "express";
import { storage } from "./storage";
import { type User, insertUserSchema, insertChatMessageSchema, type FeatureMode } from "@shared/schema";
import { Request, Response } from "express";
import { randomUUID } from "crypto";

const router = Router();

// User routes
router.get("/users/:id", async (req: Request, res: Response) => {
  const { id } = req.params;
  const user = await storage.getUser(id);
  if (!user) {
    res.status(404).json({ error: "User not found" });
    return;
  }
  res.json(user);
});

router.post("/users", async (req: Request, res: Response) => {
  try {
    const userData = insertUserSchema.parse(req.body);
    const user = await storage.createUser(userData);
    res.status(201).json(user);
  } catch (error) {
    res.status(400).json({ error: "Invalid user data" });
  }
});

// Academic content routes
router.get("/academic/classes", async (req: Request, res: Response) => {
  const classes = await storage.getAcademicClasses();
  res.json(classes);
});

// Chat routes
router.get("/chat/:sessionId/messages", async (req: Request, res: Response) => {
  const { sessionId } = req.params;
  const messages = await storage.getChatMessages(sessionId);
  res.json(messages);
});

router.post("/chat/:sessionId/messages", async (req: Request, res: Response) => {
  try {
    const { sessionId } = req.params;
    const messageData = insertChatMessageSchema.parse({
      ...req.body,
      sessionId
    });
    
    // Create user message first
    const userMessage = await storage.createChatMessage(messageData);
    
    // Generate AI response based on feature mode
    let aiResponse = "";
    const mode = messageData.messageType as FeatureMode;
    
    switch (mode) {
      case "topics":
        aiResponse = generateTopicsResponse(messageData.content, messageData.metadata);
        break;
      case "qa":
        aiResponse = generateQAResponse(messageData.content, messageData.metadata);
        break;
      case "study_plan":
        aiResponse = generateStudyPlanResponse(messageData.content, messageData.metadata);
        break;
      default:
        aiResponse = "Hello! I'm your Personal Tutor Agent. Please select a learning mode (Topics, Q&A, or Study Plan) and your academic content to get started! 📚";
    }
    
    // Create AI response message
    const aiMessage = await storage.createChatMessage({
      sessionId,
      content: aiResponse,
      sender: "assistant",
      messageType: mode || "general",
      metadata: messageData.metadata
    });
    
    res.json({ userMessage, aiMessage });
  } catch (error) {
    console.error('Chat error:', error);
    res.status(400).json({ error: "Invalid message data" });
  }
});

// Helper functions for generating AI responses
function generateTopicsResponse(userInput: string, metadata: any): string {
  const chapterName = metadata?.chapterName || "this chapter";
  const subjectName = metadata?.subjectName || "this subject";
  
  return `🎯 **Important Topics for ${chapterName}**

Here are the key topics you should focus on:

**🔥 High Priority:**
• Core concepts and definitions
• Fundamental principles and laws
• Problem-solving techniques

**📚 Medium Priority:**
• Examples and applications
• Related formulas and equations
• Common misconceptions to avoid

**✨ Advanced Topics:**
• Real-world applications
• Connection to other chapters
• Exam-style questions

Would you like me to elaborate on any of these topics or help you with specific concepts from ${subjectName}? 🚀`;
}

function generateQAResponse(userInput: string, metadata: any): string {
  const chapterName = metadata?.chapterName || "this topic";
  
  // Simple keyword-based responses for demo
  const lowerInput = userInput.toLowerCase();
  
  if (lowerInput.includes("what") || lowerInput.includes("define")) {
    return `🤔 **Great question!**

Regarding ${chapterName}, let me explain:

This is a fundamental concept that involves understanding the basic principles and their applications. The key points to remember are:

• **Definition**: [Core concept explanation]
• **Key Features**: [Important characteristics]
• **Applications**: [Where this is used]

Would you like me to provide more specific examples or clarify any particular aspect? 💡`;
  }
  
  if (lowerInput.includes("how") || lowerInput.includes("solve")) {
    return `⚡ **Problem-Solving Approach**

For ${chapterName}, here's a step-by-step method:

**Step 1**: Identify what you know and what you need to find
**Step 2**: Choose the appropriate formula or concept
**Step 3**: Apply the method systematically
**Step 4**: Check your answer for reasonableness

**Pro Tip**: Practice similar problems to build confidence! 🎯

Need help with a specific problem or concept?`;
  }
  
  return `💭 **Interesting question about ${chapterName}!**

Let me help you understand this better. This concept is important because it forms the foundation for many other topics in this subject.

**Key Points:**
• Understanding the basics is crucial
• Practice helps build intuition
• Connect concepts to real-world examples

Could you be more specific about what aspect you'd like me to explain? I'm here to help! 🌟`;
}

function generateStudyPlanResponse(userInput: string, metadata: any): string {
  const chapterName = metadata?.chapterName || "this chapter";
  const subjectName = metadata?.subjectName || "this subject";
  const className = metadata?.className || "your grade";
  
  return `📅 **Personalized Study Plan for ${chapterName}**

**🎯 Week 1: Foundation Building**
• Day 1-2: Read and understand basic concepts
• Day 3-4: Practice fundamental problems
• Day 5: Review and clarify doubts

**📚 Week 2: Skill Development**
• Day 1-3: Solve intermediate level problems
• Day 4-5: Work on application-based questions
• Weekend: Take practice tests

**🚀 Week 3: Mastery & Review**
• Day 1-2: Solve challenging problems
• Day 3-4: Review all concepts
• Day 5: Final practice test

**📝 Daily Tips:**
• Study for 45-60 minutes
• Take 10-minute breaks
• Make summary notes
• Practice 5-10 problems daily

**🎯 Success Metrics:**
• ✅ Understand core concepts
• ✅ Solve 80% of practice problems
• ✅ Score well on practice tests

Would you like me to customize this plan based on your specific needs or timeline? 💪`;
}

export async function registerRoutes(app: Express): Promise<Server> {
  // Register API routes
  app.use("/api", router);

  const httpServer = createServer(app);
  return httpServer;
}