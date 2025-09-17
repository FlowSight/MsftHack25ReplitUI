import { type User, type InsertUser, type ChatMessage, type InsertChatMessage, type AcademicClass } from "@shared/schema";
import { randomUUID } from "crypto";

// modify the interface with any CRUD methods
// you might need

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  // Chat functionality
  getChatMessages(sessionId: string): Promise<ChatMessage[]>;
  createChatMessage(message: InsertChatMessage): Promise<ChatMessage>;
  
  // Academic content
  getAcademicClasses(): Promise<AcademicClass[]>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private chatMessages: Map<string, ChatMessage[]>;
  private academicClasses: AcademicClass[];

  constructor() {
    this.users = new Map();
    this.chatMessages = new Map();
    this.initializeAcademicClasses();
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  async getChatMessages(sessionId: string): Promise<ChatMessage[]> {
    return this.chatMessages.get(sessionId) || [];
  }

  async createChatMessage(insertMessage: InsertChatMessage): Promise<ChatMessage> {
    const id = randomUUID();
    const message: ChatMessage = {
      ...insertMessage,
      id,
      timestamp: new Date(),
    };

    const sessionMessages = this.chatMessages.get(insertMessage.sessionId) || [];
    sessionMessages.push(message);
    this.chatMessages.set(insertMessage.sessionId, sessionMessages);

    return message;
  }

  async getAcademicClasses(): Promise<AcademicClass[]> {
    return this.academicClasses;
  }

  private initializeAcademicClasses() {
    this.academicClasses = [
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
              { id: "ch3", name: "Quadrilaterals", description: "Properties and theorems of quadrilaterals" },
              { id: "ch4", name: "Data Handling", description: "Organizing and representing data" }
            ]
          },
          {
            id: "science",
            name: "Science",
            chapters: [
              { id: "ch1", name: "Crop Production", description: "Modern farming techniques and crop management" },
              { id: "ch2", name: "Microorganisms", description: "Useful and harmful microorganisms" },
              { id: "ch3", name: "Synthetic Fibres", description: "Types and properties of synthetic fibres" },
              { id: "ch4", name: "Materials", description: "Metals, non-metals and their uses" },
              { id: "ch5", name: "Coal and Petroleum", description: "Formation and uses of fossil fuels" }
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
              { id: "ch3", name: "Coordinate Geometry", description: "Cartesian plane and plotting points" },
              { id: "ch4", name: "Linear Equations", description: "Equations in two variables" }
            ]
          },
          {
            id: "science",
            name: "Science",
            chapters: [
              { id: "ch1", name: "Matter in Our Surroundings", description: "States of matter and particle nature" },
              { id: "ch2", name: "Is Matter Pure?", description: "Mixtures, compounds, and elements" },
              { id: "ch3", name: "Atoms and Molecules", description: "Basic structure of matter" },
              { id: "ch4", name: "Structure of Atom", description: "Atomic structure and electron arrangement" },
              { id: "ch5", name: "Fundamental Unit of Life", description: "Cell structure and functions" }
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
              { id: "ch3", name: "Pair of Linear Equations", description: "Solving systems of linear equations" },
              { id: "ch4", name: "Quadratic Equations", description: "Solutions of quadratic equations" }
            ]
          },
          {
            id: "science",
            name: "Science",
            chapters: [
              { id: "ch1", name: "Chemical Reactions", description: "Types and balancing of chemical reactions" },
              { id: "ch2", name: "Acids, Bases and Salts", description: "Properties and reactions" },
              { id: "ch3", name: "Metals and Non-metals", description: "Physical and chemical properties" },
              { id: "ch4", name: "Carbon Compounds", description: "Organic chemistry basics" },
              { id: "ch5", name: "Life Processes", description: "Life processes in living organisms" }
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
              { id: "ch2", name: "Structure of Atom", description: "Bohr model and quantum numbers" },
              { id: "ch3", name: "Classification of Elements", description: "Periodic table and periodicity" }
            ]
          },
          {
            id: "biology",
            name: "Biology",
            chapters: [
              { id: "ch1", name: "Diversity in Living World", description: "Classification of living organisms" },
              { id: "ch2", name: "Structural Organization", description: "Cell structure and biomolecules" },
              { id: "ch3", name: "Cell Structure and Function", description: "Cell cycle and cell division" }
            ]
          }
        ]
      }
    ];
  }
}

export const storage = new MemStorage();
