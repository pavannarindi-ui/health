// server/index.ts
import express2 from "express";

// server/routes.ts
import { createServer } from "http";

// server/storage.ts
import { randomUUID } from "crypto";
import dotenv from "dotenv";
dotenv.config();

console.log("API Key Loaded:", process.env.GROQ_API_KEY);


var MemStorage = class {
  users;
  medicalRecords;
  followUps;
  chatMessages;
  doctors;
  medicalResources;
  constructor() {
    this.users = /* @__PURE__ */ new Map();
    this.medicalRecords = /* @__PURE__ */ new Map();
    this.followUps = /* @__PURE__ */ new Map();
    this.chatMessages = /* @__PURE__ */ new Map();
    this.doctors = /* @__PURE__ */ new Map();
    this.medicalResources = /* @__PURE__ */ new Map();
    this.initializeSampleData();
  }
  initializeSampleData() {
    const sampleUser = {
      id: "user-1",
      email: "Eagles@example.com",
      firstName: "Eagles",
      lastName: "war",
      profileImageUrl: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&h=200",
      healthScore: 85,
      createdAt: /* @__PURE__ */ new Date(),
      updatedAt: /* @__PURE__ */ new Date()
    };
    this.users.set(sampleUser.id, sampleUser);
    const emergencyResources = [
      {
        id: "resource-1",
        title: "CPR Instructions",
        category: "emergency",
        content: "1. Check responsiveness 2. Call 911 3. Check pulse 4. Start chest compressions...",
        tags: ["cpr", "emergency", "cardiac", "rescue"],
        priority: 1,
        lastUpdated: /* @__PURE__ */ new Date()
      },
      {
        id: "resource-2",
        title: "Choking Response",
        category: "emergency",
        content: "For conscious choking: 1. Stand behind person 2. Heimlich maneuver...",
        tags: ["choking", "emergency", "heimlich", "airway"],
        priority: 1,
        lastUpdated: /* @__PURE__ */ new Date()
      },
      {
        id: "resource-3",
        title: "Common Pain Medications",
        category: "drugs",
        content: "Ibuprofen: Anti-inflammatory, 400-800mg every 6-8 hours. Acetaminophen: Pain relief, 650-1000mg every 4-6 hours...",
        tags: ["medication", "pain", "ibuprofen", "acetaminophen"],
        priority: 2,
        lastUpdated: /* @__PURE__ */ new Date()
      }
    ];
    emergencyResources.forEach((resource) => {
      this.medicalResources.set(resource.id, resource);
    });
    const sampleFollowUp = {
      id: "followup-1",
      userId: "user-1",
      recordId: "record-1",
      title: "Headache Recovery",
      description: "Monitor headache symptoms and medication effectiveness",
      status: "active",
      progress: 43,
      nextCheckIn: new Date(Date.now() + 24 * 60 * 60 * 1e3),
      totalDays: 7,
      currentDay: 3,
      createdAt: /* @__PURE__ */ new Date(),
      updatedAt: /* @__PURE__ */ new Date()
    };
    this.followUps.set(sampleFollowUp.id, sampleFollowUp);
  }
  // User operations
  async getUser(id) {
    return this.users.get(id);
  }
  async getUserByEmail(email) {
    return Array.from(this.users.values()).find((user) => user.email === email);
  }
  async createUser(userData) {
    const id = randomUUID();
    const user = {
      id,
      email: userData.email || null,
      firstName: userData.firstName || null,
      lastName: userData.lastName || null,
      profileImageUrl: userData.profileImageUrl || null,
      healthScore: userData.healthScore || 85,
      createdAt: /* @__PURE__ */ new Date(),
      updatedAt: /* @__PURE__ */ new Date()
    };
    this.users.set(id, user);
    return user;
  }
  async updateUser(id, userData) {
    const existingUser = this.users.get(id);
    if (!existingUser) {
      throw new Error("User not found");
    }
    const updatedUser = {
      ...existingUser,
      ...userData,
      updatedAt: /* @__PURE__ */ new Date()
    };
    this.users.set(id, updatedUser);
    return updatedUser;
  }
  // Medical records
  async getMedicalRecord(id) {
    return this.medicalRecords.get(id);
  }
  async getMedicalRecordsByUser(userId) {
    return Array.from(this.medicalRecords.values()).filter((record) => record.userId === userId);
  }
  async createMedicalRecord(recordData) {
    const id = randomUUID();
    const record = {
      id,
      userId: recordData.userId,
      symptoms: recordData.symptoms,
      riskLevel: recordData.riskLevel || null,
      diagnosis: recordData.diagnosis || null,
      recommendations: recordData.recommendations,
      createdAt: /* @__PURE__ */ new Date()
    };
    this.medicalRecords.set(id, record);
    return record;
  }
  // Follow-up care
  async getFollowUp(id) {
    return this.followUps.get(id);
  }
  async getFollowUpsByUser(userId) {
    return Array.from(this.followUps.values()).filter((followUp) => followUp.userId === userId);
  }
  async createFollowUp(followUpData) {
    const id = randomUUID();
    const followUp = {
      id,
      userId: followUpData.userId,
      recordId: followUpData.recordId,
      title: followUpData.title,
      description: followUpData.description || null,
      status: followUpData.status || null,
      progress: followUpData.progress || null,
      nextCheckIn: followUpData.nextCheckIn || null,
      totalDays: followUpData.totalDays || null,
      currentDay: followUpData.currentDay || null,
      createdAt: /* @__PURE__ */ new Date(),
      updatedAt: /* @__PURE__ */ new Date()
    };
    this.followUps.set(id, followUp);
    return followUp;
  }
  async updateFollowUp(id, followUpData) {
    const existingFollowUp = this.followUps.get(id);
    if (!existingFollowUp) {
      throw new Error("Follow-up not found");
    }
    const updatedFollowUp = {
      ...existingFollowUp,
      ...followUpData,
      updatedAt: /* @__PURE__ */ new Date()
    };
    this.followUps.set(id, updatedFollowUp);
    return updatedFollowUp;
  }
  // Chat messages
  async getChatMessagesByUser(userId) {
    return Array.from(this.chatMessages.values()).filter((message) => message.userId === userId).sort((a, b) => (a.createdAt || /* @__PURE__ */ new Date()).getTime() - (b.createdAt || /* @__PURE__ */ new Date()).getTime());
  }
  async createChatMessage(messageData) {
    const id = randomUUID();
    const message = {
      id,
      userId: messageData.userId,
      message: messageData.message,
      response: messageData.response,
      isVoice: messageData.isVoice || null,
      createdAt: /* @__PURE__ */ new Date()
    };
    this.chatMessages.set(id, message);
    return message;
  }
  // Doctor operations
  async getDoctor(id) {
    return this.doctors.get(id);
  }
  async getDoctorByLicense(licenseNumber) {
    return Array.from(this.doctors.values()).find((doctor) => doctor.licenseNumber === licenseNumber);
  }
  async createDoctor(doctorData) {
    const id = randomUUID();
    const doctor = {
      id,
      licenseNumber: doctorData.licenseNumber,
      firstName: doctorData.firstName,
      lastName: doctorData.lastName,
      specialty: doctorData.specialty || null,
      email: doctorData.email || null,
      isVerified: doctorData.isVerified || null,
      createdAt: /* @__PURE__ */ new Date()
    };
    this.doctors.set(id, doctor);
    return doctor;
  }
  // Medical resources
  async getMedicalResources() {
    return Array.from(this.medicalResources.values()).sort((a, b) => (a.priority || 1) - (b.priority || 1));
  }
  async getMedicalResourcesByCategory(category) {
    return Array.from(this.medicalResources.values()).filter((resource) => resource.category === category).sort((a, b) => (a.priority || 1) - (b.priority || 1));
  }
  async createMedicalResource(resourceData) {
    const id = randomUUID();
    const resource = {
      id,
      title: resourceData.title,
      category: resourceData.category,
      content: resourceData.content,
      tags: resourceData.tags,
      priority: resourceData.priority || null,
      lastUpdated: /* @__PURE__ */ new Date()
    };
    this.medicalResources.set(id, resource);
    return resource;
  }
};
var storage = new MemStorage();

// shared/schema.ts
import { sql } from "drizzle-orm";
import { pgTable, text, varchar, timestamp, integer, boolean, jsonb } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";
var users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  email: varchar("email").unique(),
  firstName: varchar("first_name"),
  lastName: varchar("last_name"),
  profileImageUrl: varchar("profile_image_url"),
  healthScore: integer("health_score").default(85),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow()
});
var medicalRecords = pgTable("medical_records", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull(),
  symptoms: jsonb("symptoms").notNull(),
  // Array of symptoms with body locations
  riskLevel: varchar("risk_level"),
  // LOW, MEDIUM, HIGH, CRITICAL
  diagnosis: text("diagnosis"),
  recommendations: jsonb("recommendations").notNull(),
  // Personalized recommendations
  createdAt: timestamp("created_at").defaultNow()
});
var followUps = pgTable("follow_ups", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull(),
  recordId: varchar("record_id").notNull(),
  title: varchar("title").notNull(),
  description: text("description"),
  status: varchar("status").default("active"),
  // active, completed, cancelled
  progress: integer("progress").default(0),
  // 0-100
  nextCheckIn: timestamp("next_check_in"),
  totalDays: integer("total_days").default(7),
  currentDay: integer("current_day").default(1),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow()
});
var chatMessages = pgTable("chat_messages", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull(),
  message: text("message").notNull(),
  response: text("response").notNull(),
  isVoice: boolean("is_voice").default(false),
  createdAt: timestamp("created_at").defaultNow()
});
var doctors = pgTable("doctors", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  licenseNumber: varchar("license_number").notNull().unique(),
  firstName: varchar("first_name").notNull(),
  lastName: varchar("last_name").notNull(),
  specialty: varchar("specialty"),
  email: varchar("email").unique(),
  isVerified: boolean("is_verified").default(false),
  createdAt: timestamp("created_at").defaultNow()
});
var medicalResources = pgTable("medical_resources", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  title: varchar("title").notNull(),
  category: varchar("category").notNull(),
  // emergency, drugs, first-aid, articles
  content: text("content").notNull(),
  tags: jsonb("tags").notNull(),
  // Array of search tags
  priority: integer("priority").default(1),
  // For offline caching priority
  lastUpdated: timestamp("last_updated").defaultNow()
});
var insertUserSchema = createInsertSchema(users).omit({
  id: true,
  createdAt: true,
  updatedAt: true
});
var insertMedicalRecordSchema = createInsertSchema(medicalRecords).omit({
  id: true,
  createdAt: true
});
var insertFollowUpSchema = createInsertSchema(followUps).omit({
  id: true,
  createdAt: true,
  updatedAt: true
});
var insertChatMessageSchema = createInsertSchema(chatMessages).omit({
  id: true,
  createdAt: true
});
var insertDoctorSchema = createInsertSchema(doctors).omit({
  id: true,
  createdAt: true
});
var insertMedicalResourceSchema = createInsertSchema(medicalResources).omit({
  id: true,
  lastUpdated: true
});
var symptomAnalysisSchema = z.object({
  bodyPart: z.string().min(1, "Body part is required"),
  symptoms: z.string().min(1, "Symptom description is required"),
  painLevel: z.number().min(1).max(10),
  duration: z.string().min(1, "Duration is required"),
  additionalInfo: z.string().optional()
});
var chatRequestSchema = z.object({
  message: z.string().min(1, "Message is required"),
  isVoice: z.boolean().default(false),
  context: z.string().optional()
});
var doctorLoginSchema = z.object({
  licenseNumber: z.string().min(1, "License number is required"),
  pin: z.string().min(4, "PIN must be at least 4 characters")
});

// server/services/openai.ts
import Groq from "groq-sdk";

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY, // ✅ Make sure it's correct
});

async function analyzeMedicalChat(message, context) {
  try {
    const systemPrompt = `You are a medical AI assistant. Provide helpful, accurate medical information while always emphasizing the importance of professional medical consultation. 
    
    Guidelines:
    - Provide informative responses about symptoms, conditions, and general health
    - Always include appropriate medical disclaimers
    - Identify potential emergency situations and advise immediate medical attention
    - Suggest when to consult healthcare professionals
    - Do not provide specific diagnoses or prescribe medications
    - Be empathetic and supportive
    
    Respond with JSON in this format: {
      "response": "your detailed response",
      "confidence": 0.85,
      "requiresUrgentCare": false,
      "recommendations": ["recommendation1", "recommendation2"]
    }`;
    const userMessage = context ? `Context: ${context}

Question: ${message}` : message;
    const response = await groq.chat.completions.create({
      model: "llama-3.3-70b-versatile",
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: userMessage }
      ],
      response_format: { type: "json_object" },
      temperature: 0.7,
      max_tokens: 1e3
    });
    const result = JSON.parse(response.choices[0].message.content || "{}");
    return {
      response: result.response || "I'm sorry, I couldn't process your request. Please consult a healthcare professional.",
      confidence: Math.max(0, Math.min(1, result.confidence || 0.5)),
      requiresUrgentCare: result.requiresUrgentCare || false,
      recommendations: result.recommendations || []
    };
  } catch (error) {
    console.error("Groq medical chat error:", error);
    throw new Error("Failed to process medical chat: " + error.message);
  }
}
async function analyzeSymptoms(bodyPart, symptoms, painLevel, duration, additionalInfo) {
  try {
    const systemPrompt = `You are a medical symptom analysis AI. Analyze the provided symptoms and provide a structured assessment.
    
    Important guidelines:
    - Never provide definitive diagnoses - only suggest possibilities
    - Always recommend professional medical evaluation for concerning symptoms
    - Consider pain level (1-10) and duration in your assessment
    - Provide appropriate risk level based on symptom severity
    - Include clear emergency signals that require immediate attention
    
    Risk Levels:
    - LOW: Minor symptoms, self-care possible
    - MEDIUM: Should see doctor within few days
    - HIGH: Should see doctor within 24 hours
    - CRITICAL: Seek immediate emergency care
    
    Respond with JSON in this format: {
      "riskLevel": "LOW|MEDIUM|HIGH|CRITICAL",
      "diagnosis": "possible conditions description",
      "confidence": 0.75,
      "recommendations": {
        "medications": ["suggestion1"],
        "diet": ["suggestion1"],
        "lifestyle": ["suggestion1"],
        "followUp": ["suggestion1"]
      },
      "urgentCare": false,
      "emergencySignals": ["signal1", "signal2"]
    }`;
    const userInput = `
    Body Part: ${bodyPart}
    Symptoms: ${symptoms}
    Pain Level: ${painLevel}/10
    Duration: ${duration}
    Additional Info: ${additionalInfo || "None"}
    `;
    const response = await groq.chat.completions.create({
      model: "llama-3.3-70b-versatile",
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: userInput }
      ],
      response_format: { type: "json_object" },
      temperature: 0.3,
      // Lower temperature for more consistent medical analysis
      max_tokens: 1500
    });
    const result = JSON.parse(response.choices[0].message.content || "{}");
    return {
      riskLevel: result.riskLevel || "MEDIUM",
      diagnosis: result.diagnosis || "Unable to determine possible conditions. Please consult a healthcare professional.",
      confidence: Math.max(0, Math.min(1, result.confidence || 0.5)),
      recommendations: {
        medications: result.recommendations?.medications || [],
        diet: result.recommendations?.diet || [],
        lifestyle: result.recommendations?.lifestyle || [],
        followUp: result.recommendations?.followUp || ["Consult with a healthcare professional"]
      },
      urgentCare: result.urgentCare || false,
      emergencySignals: result.emergencySignals || []
    };
  } catch (error) {
    console.error("Groq symptom analysis error:", error);
    throw new Error("Failed to analyze symptoms: " + error.message);
  }
}
async function generateFollowUpPlan(diagnosis, riskLevel, currentSymptoms) {
  try {
    const systemPrompt = `You are a medical follow-up planning AI. Create a structured follow-up care plan based on the provided medical information.
    
    Guidelines:
    - Create realistic recovery timelines
    - Include specific milestones to track progress
    - Consider the risk level in planning frequency
    - Provide actionable follow-up steps
    
    Respond with JSON in this format: {
      "title": "descriptive title",
      "description": "detailed description",
      "totalDays": 7,
      "checkInFrequency": "daily|every 2 days|weekly",
      "milestones": ["milestone1", "milestone2"]
    }`;
    const userInput = `
    Diagnosis: ${diagnosis}
    Risk Level: ${riskLevel}
    Current Symptoms: ${currentSymptoms}
    `;
    const response = await groq.chat.completions.create({
      model: "llama-3.3-70b-versatile",
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: userInput }
      ],
      response_format: { type: "json_object" },
      temperature: 0.4,
      max_tokens: 800
    });
    const result = JSON.parse(response.choices[0].message.content || "{}");
    return {
      title: result.title || "Recovery Monitoring",
      description: result.description || "Monitor symptoms and recovery progress",
      totalDays: result.totalDays || 7,
      checkInFrequency: result.checkInFrequency || "daily",
      milestones: result.milestones || ["Symptom improvement", "Full recovery"]
    };
  } catch (error) {
    console.error("Groq follow-up planning error:", error);
    throw new Error("Failed to generate follow-up plan: " + error.message);
  }
}

// server/services/medicalApi.ts
var MedicalApiService = class {
  fdaApiKey;
  baseUrl;
  constructor() {
    this.fdaApiKey = process.env.FDA_API_KEY || process.env.MEDICAL_API_KEY || "";
    this.baseUrl = "https://api.fda.gov";
  }
  async searchDrugInfo(drugName) {
    try {
      const response = await fetch(
        `${this.baseUrl}/drug/label.json?search=openfda.brand_name:"${drugName}"&limit=1`
      );
      if (!response.ok) {
        throw new Error(`FDA API error: ${response.status}`);
      }
      const data = await response.json();
      if (data.results && data.results.length > 0) {
        const drug = data.results[0];
        return {
          name: drug.openfda?.brand_name?.[0] || drugName,
          genericName: drug.openfda?.generic_name?.[0] || "",
          dosage: drug.dosage_and_administration?.[0] || "Consult prescribing information",
          sideEffects: drug.adverse_reactions || [],
          contraindications: drug.contraindications || [],
          interactions: drug.drug_interactions || []
        };
      }
      return null;
    } catch (error) {
      console.error("Drug info search error:", error);
      return {
        name: drugName,
        genericName: "Information not available",
        dosage: "Consult healthcare provider for proper dosage",
        sideEffects: ["Consult prescribing information"],
        contraindications: ["Consult healthcare provider"],
        interactions: ["Always inform your doctor of all medications"]
      };
    }
  }
  async checkDrugInteractions(drug1, drug2) {
    try {
      const commonInteractions = [
        {
          drugs: ["warfarin", "aspirin"],
          severity: "major",
          description: "Increased risk of bleeding",
          recommendation: "Monitor closely and consider alternative therapy"
        },
        {
          drugs: ["acetaminophen", "alcohol"],
          severity: "moderate",
          description: "Increased risk of liver damage",
          recommendation: "Avoid alcohol while taking acetaminophen"
        }
      ];
      const interaction = commonInteractions.find(
        (item) => item.drugs.includes(drug1.toLowerCase()) && item.drugs.includes(drug2.toLowerCase())
      );
      if (interaction) {
        return {
          drug1,
          drug2,
          severity: interaction.severity,
          description: interaction.description,
          recommendation: interaction.recommendation
        };
      }
      return null;
    } catch (error) {
      console.error("Drug interaction check error:", error);
      return null;
    }
  }
  calculateBMI(weight, height, unit = "metric") {
    try {
      let bmi;
      if (unit === "imperial") {
        bmi = weight / (height * height) * 703;
      } else {
        bmi = weight / (height * height);
      }
      bmi = Math.round(bmi * 10) / 10;
      let status;
      let recommendation;
      if (bmi < 18.5) {
        status = "warning";
        recommendation = "Consider consulting a healthcare provider about healthy weight gain strategies.";
      } else if (bmi >= 18.5 && bmi < 25) {
        status = "normal";
        recommendation = "Maintain your current weight through balanced diet and regular exercise.";
      } else if (bmi >= 25 && bmi < 30) {
        status = "warning";
        recommendation = "Consider lifestyle changes to achieve a healthier weight range.";
      } else {
        status = "critical";
        recommendation = "Consult a healthcare provider for a comprehensive weight management plan.";
      }
      return {
        type: "bmi",
        value: bmi,
        status,
        recommendation
      };
    } catch (error) {
      console.error("BMI calculation error:", error);
      return {
        type: "bmi",
        value: 0,
        status: "warning",
        recommendation: "Unable to calculate BMI. Please check your input values."
      };
    }
  }
  calculateDailyCalories(age, gender, weight, height, activityLevel) {
    try {
      let bmr;
      if (gender === "male") {
        bmr = 88.362 + 13.397 * weight + 4.799 * height - 5.677 * age;
      } else {
        bmr = 447.593 + 9.247 * weight + 3.098 * height - 4.33 * age;
      }
      const activityMultipliers = {
        sedentary: 1.2,
        light: 1.375,
        moderate: 1.55,
        active: 1.725,
        very_active: 1.9
      };
      const dailyCalories = Math.round(bmr * activityMultipliers[activityLevel]);
      return {
        type: "calories",
        value: dailyCalories,
        status: "normal",
        recommendation: `Based on your profile, aim for approximately ${dailyCalories} calories per day to maintain your current weight.`
      };
    } catch (error) {
      console.error("Calorie calculation error:", error);
      return {
        type: "calories",
        value: 2e3,
        status: "warning",
        recommendation: "Unable to calculate precise caloric needs. Consider consulting a nutritionist."
      };
    }
  }
  async getEmergencyInfo(condition) {
    const emergencyProcedures = {
      "heart_attack": {
        title: "Heart Attack Response",
        steps: [
          "Call 911 immediately",
          "Have person sit down and rest",
          "Loosen any tight clothing",
          "If prescribed, help them take nitroglycerin",
          "If available and person is not allergic, give aspirin",
          "Be prepared to perform CPR if person becomes unconscious"
        ],
        whenToCall911: [
          "Chest pain or discomfort",
          "Pain spreading to arms, neck, jaw, or back",
          "Shortness of breath",
          "Nausea or vomiting",
          "Cold sweats",
          "Lightheadedness"
        ],
        disclaimer: "This is emergency guidance only. Always call 911 for suspected heart attacks."
      },
      "choking": {
        title: "Choking Response",
        steps: [
          "Ask 'Are you choking?' If they can speak, encourage coughing",
          "If they cannot speak, stand behind them",
          "Place arms around their waist",
          "Make a fist with one hand, place thumb side against upper abdomen",
          "Grasp fist with other hand and thrust upward quickly",
          "Repeat until object is expelled or person becomes unconscious",
          "If unconscious, call 911 and begin CPR"
        ],
        whenToCall911: [
          "Person cannot breathe or speak",
          "Person becomes unconscious",
          "Object cannot be removed",
          "Person continues to have difficulty breathing after object removal"
        ],
        disclaimer: "This is emergency guidance only. Call 911 if choking cannot be resolved quickly."
      }
    };
    const procedure = emergencyProcedures[condition.toLowerCase()];
    if (procedure) {
      return procedure;
    }
    return {
      title: "Emergency Response",
      steps: [
        "Ensure scene safety",
        "Check person's responsiveness",
        "Call 911 if person is unresponsive or in distress",
        "Provide basic comfort and reassurance",
        "Do not move person unless in immediate danger",
        "Monitor breathing and pulse if trained"
      ],
      whenToCall911: [
        "Person is unconscious or unresponsive",
        "Severe bleeding that won't stop",
        "Signs of stroke (facial drooping, arm weakness, speech difficulty)",
        "Severe difficulty breathing",
        "Chest pain",
        "Signs of severe allergic reaction"
      ],
      disclaimer: "When in doubt, always call 911. This information is not a substitute for professional emergency medical training."
    };
  }
};
var medicalApiService = new MedicalApiService();

// server/routes.ts
async function registerRoutes(app2) {
  app2.get("/api/health", (req, res) => {
    res.json({ status: "ok", timestamp: (/* @__PURE__ */ new Date()).toISOString() });
  });
  app2.get("/api/users/:id", async (req, res) => {
    try {
      const user = await storage.getUser(req.params.id);
      if (!user) {
        return res.status(404).json({ message: "User not found" });
      }
      res.json(user);
    } catch (error) {
      console.error("Get user error:", error);
      res.status(500).json({ message: "Failed to get user" });
    }
  });
  app2.get("/api/user", async (req, res) => {
    try {
      const user = await storage.getUser("user-1");
      if (!user) {
        return res.status(404).json({ message: "User not found" });
      }
      res.json(user);
    } catch (error) {
      console.error("Get current user error:", error);
      res.status(500).json({ message: "Failed to get user" });
    }
  });
  app2.post("/api/medical-chat", async (req, res) => {
    try {
      const validatedData = chatRequestSchema.parse(req.body);
      const userId = "user-1";
      const chatResponse = await analyzeMedicalChat(
        validatedData.message,
        validatedData.context
      );
      await storage.createChatMessage({
        userId,
        message: validatedData.message,
        response: chatResponse.response,
        isVoice: validatedData.isVoice
      });
      res.json(chatResponse);
    } catch (error) {
      console.error("Medical chat error:", error);
      res.status(500).json({
        message: "Failed to process medical chat",
        error: error instanceof Error ? error.message : "Unknown error"
      });
    }
  });
  app2.get("/api/chat-history/:userId", async (req, res) => {
    try {
      const messages = await storage.getChatMessagesByUser(req.params.userId);
      res.json(messages);
    } catch (error) {
      console.error("Get chat history error:", error);
      res.status(500).json({ message: "Failed to get chat history" });
    }
  });
  app2.post("/api/analyze-symptoms", async (req, res) => {
    try {
      const validatedData = symptomAnalysisSchema.parse(req.body);
      const userId = "user-1";
      const analysis = await analyzeSymptoms(
        validatedData.bodyPart,
        validatedData.symptoms,
        validatedData.painLevel,
        validatedData.duration,
        validatedData.additionalInfo
      );
      const medicalRecord = await storage.createMedicalRecord({
        userId,
        symptoms: {
          bodyPart: validatedData.bodyPart,
          description: validatedData.symptoms,
          painLevel: validatedData.painLevel,
          duration: validatedData.duration
        },
        riskLevel: analysis.riskLevel,
        diagnosis: analysis.diagnosis,
        recommendations: analysis.recommendations
      });
      if (analysis.riskLevel !== "LOW") {
        const followUpPlan = await generateFollowUpPlan(
          analysis.diagnosis,
          analysis.riskLevel,
          validatedData.symptoms
        );
        await storage.createFollowUp({
          userId,
          recordId: medicalRecord.id,
          title: followUpPlan.title,
          description: followUpPlan.description,
          status: "active",
          progress: 0,
          nextCheckIn: new Date(Date.now() + 24 * 60 * 60 * 1e3),
          // Tomorrow
          totalDays: followUpPlan.totalDays,
          currentDay: 1
        });
      }
      res.json({ ...analysis, recordId: medicalRecord.id });
    } catch (error) {
      console.error("Symptom analysis error:", error);
      res.status(500).json({
        message: "Failed to analyze symptoms",
        error: error instanceof Error ? error.message : "Unknown error"
      });
    }
  });
  app2.get("/api/follow-ups/:userId", async (req, res) => {
    try {
      const followUps2 = await storage.getFollowUpsByUser(req.params.userId);
      res.json(followUps2);
    } catch (error) {
      console.error("Get follow-ups error:", error);
      res.status(500).json({ message: "Failed to get follow-ups" });
    }
  });
  app2.put("/api/follow-ups/:id", async (req, res) => {
    try {
      const updates = req.body;
      const updatedFollowUp = await storage.updateFollowUp(req.params.id, updates);
      res.json(updatedFollowUp);
    } catch (error) {
      console.error("Update follow-up error:", error);
      res.status(500).json({ message: "Failed to update follow-up" });
    }
  });
  app2.post("/api/doctor-login", async (req, res) => {
    try {
      const validatedData = doctorLoginSchema.parse(req.body);
      const doctor = await storage.getDoctorByLicense(validatedData.licenseNumber);
      if (!doctor) {
        return res.status(401).json({ message: "Invalid license number or PIN" });
      }
      if (validatedData.pin.length < 4) {
        return res.status(401).json({ message: "Invalid license number or PIN" });
      }
      res.json({
        success: true,
        doctor: {
          id: doctor.id,
          firstName: doctor.firstName,
          lastName: doctor.lastName,
          specialty: doctor.specialty,
          isVerified: doctor.isVerified
        }
      });
    } catch (error) {
      console.error("Doctor login error:", error);
      res.status(500).json({ message: "Login failed" });
    }
  });
  app2.get("/api/medical-resources", async (req, res) => {
    try {
      const category = req.query.category;
      let resources;
      if (category) {
        resources = await storage.getMedicalResourcesByCategory(category);
      } else {
        resources = await storage.getMedicalResources();
      }
      res.json(resources);
    } catch (error) {
      console.error("Get medical resources error:", error);
      res.status(500).json({ message: "Failed to get medical resources" });
    }
  });
  app2.get("/api/drug-info/:drugName", async (req, res) => {
    try {
      const drugInfo = await medicalApiService.searchDrugInfo(req.params.drugName);
      if (!drugInfo) {
        return res.status(404).json({ message: "Drug information not found" });
      }
      res.json(drugInfo);
    } catch (error) {
      console.error("Drug info error:", error);
      res.status(500).json({ message: "Failed to get drug information" });
    }
  });
  app2.post("/api/drug-interactions", async (req, res) => {
    try {
      const { drug1, drug2 } = req.body;
      if (!drug1 || !drug2) {
        return res.status(400).json({ message: "Both drug names are required" });
      }
      const interaction = await medicalApiService.checkDrugInteractions(drug1, drug2);
      res.json(interaction);
    } catch (error) {
      console.error("Drug interaction check error:", error);
      res.status(500).json({ message: "Failed to check drug interactions" });
    }
  });
  app2.post("/api/calculate-bmi", async (req, res) => {
    try {
      const { weight, height, unit } = req.body;
      if (!weight || !height) {
        return res.status(400).json({ message: "Weight and height are required" });
      }
      const bmi = medicalApiService.calculateBMI(
        parseFloat(weight),
        parseFloat(height),
        unit || "metric"
      );
      res.json(bmi);
    } catch (error) {
      console.error("BMI calculation error:", error);
      res.status(500).json({ message: "Failed to calculate BMI" });
    }
  });
  app2.post("/api/calculate-calories", async (req, res) => {
    try {
      const { age, gender, weight, height, activityLevel } = req.body;
      if (!age || !gender || !weight || !height || !activityLevel) {
        return res.status(400).json({ message: "All parameters are required" });
      }
      const calories = medicalApiService.calculateDailyCalories(
        parseInt(age),
        gender,
        parseFloat(weight),
        parseFloat(height),
        activityLevel
      );
      res.json(calories);
    } catch (error) {
      console.error("Calorie calculation error:", error);
      res.status(500).json({ message: "Failed to calculate calories" });
    }
  });
  app2.get("/api/emergency-info/:condition", async (req, res) => {
    try {
      const emergencyInfo = await medicalApiService.getEmergencyInfo(req.params.condition);
      res.json(emergencyInfo);
    } catch (error) {
      console.error("Emergency info error:", error);
      res.status(500).json({ message: "Failed to get emergency information" });
    }
  });
  const httpServer = createServer(app2);
  return httpServer;
}

// server/vite.ts
import express from "express";
import fs from "fs";
import path2 from "path";
import { createServer as createViteServer, createLogger } from "vite";

// vite.config.ts
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "path";
import runtimeErrorOverlay from "@replit/vite-plugin-runtime-error-modal";
var vite_config_default = defineConfig({
  plugins: [
    react(),
    runtimeErrorOverlay(),
    ...process.env.NODE_ENV !== "production" && process.env.REPL_ID !== void 0 ? [
      await import("@replit/vite-plugin-cartographer").then(
        (m) => m.cartographer()
      )
    ] : []
  ],
  resolve: {
    alias: {
      "@": path.resolve(import.meta.dirname, "client", "src"),
      "@shared": path.resolve(import.meta.dirname, "shared"),
      "@assets": path.resolve(import.meta.dirname, "attached_assets")
    }
  },
  root: path.resolve(import.meta.dirname, "client"),
  build: {
    outDir: path.resolve(import.meta.dirname, "dist/public"),
    emptyOutDir: true
  },
  server: {
    fs: {
      strict: true,
      deny: ["**/.*"]
    }
  }
});

// server/vite.ts
import { nanoid } from "nanoid";
var viteLogger = createLogger();
function log(message, source = "express") {
  const formattedTime = (/* @__PURE__ */ new Date()).toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
    second: "2-digit",
    hour12: true
  });
  console.log(`${formattedTime} [${source}] ${message}`);
}
async function setupVite(app2, server) {
  const serverOptions = {
    middlewareMode: true,
    hmr: { server },
    allowedHosts: true
  };
  const vite = await createViteServer({
    ...vite_config_default,
    configFile: false,
    customLogger: {
      ...viteLogger,
      error: (msg, options) => {
        viteLogger.error(msg, options);
        process.exit(1);
      }
    },
    server: serverOptions,
    appType: "custom"
  });
  app2.use(vite.middlewares);
  app2.use("*", async (req, res, next) => {
    const url = req.originalUrl;
    try {
      const clientTemplate = path2.resolve(
        import.meta.dirname,
        "..",
        "client",
        "index.html"
      );
      let template = await fs.promises.readFile(clientTemplate, "utf-8");
      template = template.replace(
        `src="/src/main.tsx"`,
        `src="/src/main.tsx?v=${nanoid()}"`
      );
      const page = await vite.transformIndexHtml(url, template);
      res.status(200).set({ "Content-Type": "text/html" }).end(page);
    } catch (e) {
      vite.ssrFixStacktrace(e);
      next(e);
    }
  });
}
function serveStatic(app2) {
  const distPath = path2.resolve(import.meta.dirname, "public");
  if (!fs.existsSync(distPath)) {
    throw new Error(
      `Could not find the build directory: ${distPath}, make sure to build the client first`
    );
  }
  app2.use(express.static(distPath));
  app2.use("*", (_req, res) => {
    res.sendFile(path2.resolve(distPath, "index.html"));
  });
}

// server/index.ts
var app = express2();
app.use(express2.json());
app.use(express2.urlencoded({ extended: false }));
app.use((req, res, next) => {
  const start = Date.now();
  const path3 = req.path;
  let capturedJsonResponse = void 0;
  const originalResJson = res.json;
  res.json = function(bodyJson, ...args) {
    capturedJsonResponse = bodyJson;
    return originalResJson.apply(res, [bodyJson, ...args]);
  };
  res.on("finish", () => {
    const duration = Date.now() - start;
    if (path3.startsWith("/api")) {
      let logLine = `${req.method} ${path3} ${res.statusCode} in ${duration}ms`;
      if (capturedJsonResponse) {
        logLine += ` :: ${JSON.stringify(capturedJsonResponse)}`;
      }
      if (logLine.length > 80) {
        logLine = logLine.slice(0, 79) + "\u2026";
      }
      log(logLine);
    }
  });
  next();
});
(async () => {
  const server = await registerRoutes(app);
  app.use((err, _req, res, _next) => {
    const status = err.status || err.statusCode || 500;
    const message = err.message || "Internal Server Error";
    res.status(status).json({ message });
    throw err;
  });
  if (app.get("env") === "development") {
    await setupVite(app, server);
  } else {
    serveStatic(app);
  }
  const port = parseInt(process.env.PORT || "5000", 10);
  const host = process.env.HOST || (app.get("env") === "development" ? "127.0.0.1" : "0.0.0.0");
  server.listen(port, host, () => {
    log(`Serving on http://${host}:${port}`);
  });
})();
