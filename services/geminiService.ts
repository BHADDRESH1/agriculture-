
import { GoogleGenAI, Type } from "@google/genai";
import { Product, LandListing, Machinery, LoanOption, SoilTestResult, GodownStock, AdvancedSoilTestResult } from '../types';

const API_KEY = process.env.API_KEY;
if (!API_KEY) {
  // This is now a soft warning as core functionality doesn't depend on it
  console.warn("API_KEY environment variable not set. AI features will be disabled.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY! });

const generateContent = async <T,>(prompt: string, responseSchema: any): Promise<T[]> => {
  if (!API_KEY) return [];
  try {
    const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: prompt,
        config: {
            responseMimeType: "application/json",
            responseSchema: {
                type: Type.ARRAY,
                items: responseSchema,
            },
        },
    });
    
    const jsonStr = response.text.trim();
    return JSON.parse(jsonStr) as T[];
  } catch (error) {
    console.error("Error generating content from Gemini:", error);
    return [];
  }
};

const generateSingleObject = async <T,>(prompt: string, responseSchema: any): Promise<T | null> => {
   if (!API_KEY) return null;
   try {
    const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: prompt,
        config: {
            responseMimeType: "application/json",
            responseSchema: responseSchema,
        },
    });
    
    const jsonStr = response.text.trim();
    return JSON.parse(jsonStr) as T;
  } catch (error) {
    console.error("Error generating single object from Gemini:", error);
    return null;
  }
}

// NOTE: Most data fetching is now handled by database.ts. 
// These functions are kept for modules that might still use AI-generated content.

// FIX: Added missing schemas and functions
const landListingSchema = {
    type: Type.OBJECT,
    properties: {
        id: { type: Type.STRING },
        ownerId: { type: Type.STRING },
        ownerName: { type: Type.STRING },
        location: { type: Type.STRING },
        areaAcres: { type: Type.NUMBER },
        soilType: { type: Type.STRING },
        pricePerYear: { type: Type.NUMBER },
        imageUrl: { type: Type.STRING, description: "A placeholder image URL like https://picsum.photos/400/300" },
    },
    required: ["id", "ownerId", "ownerName", "location", "areaAcres", "soilType", "pricePerYear", "imageUrl"],
};

export const fetchLandListings = async (): Promise<LandListing[]> => {
    const prompt = `Generate a list of 8 land leasing options. Include a unique string ID for each. Provide a placeholder image URL.`;
    return generateContent<LandListing>(prompt, landListingSchema);
};

const machinerySchema = {
    type: Type.OBJECT,
    properties: {
        id: { type: Type.STRING },
        ownerId: { type: Type.STRING },
        ownerName: { type: Type.STRING },
        type: { type: Type.STRING, description: "e.g., Tractor, Harvester" },
        model: { type: Type.STRING },
        ratePerHour: { type: Type.NUMBER },
        location: { type: Type.STRING },
        imageUrl: { type: Type.STRING, description: "A placeholder image URL like https://picsum.photos/400/300" },
    },
    required: ["id", "ownerId", "ownerName", "type", "model", "ratePerHour", "location", "imageUrl"],
};

export const fetchMachinery = async (): Promise<Machinery[]> => {
    const prompt = `Generate a list of 6 different machinery rental options. Include a unique string ID for each. Provide a placeholder image URL.`;
    return generateContent<Machinery>(prompt, machinerySchema);
};

const godownStockSchema = {
    type: Type.OBJECT,
    properties: {
        id: { type: Type.STRING },
        productId: { type: Type.STRING },
        productName: { type: Type.STRING },
        quantityKg: { type: Type.NUMBER },
        storageDate: { type: Type.STRING, description: "In YYYY-MM-DD format" },
        rackLocation: { type: Type.STRING, description: "e.g., Aisle 5, Rack 3" },
        farmerId: { type: Type.STRING },
        farmerName: { type: Type.STRING },
    },
    required: ["id", "productId", "productName", "quantityKg", "storageDate", "rackLocation", "farmerId", "farmerName"],
};

export const fetchGodownStock = async (): Promise<GodownStock[]> => {
    const prompt = `Generate a list of 10 godown stock items. Include a unique string ID for each.`;
    return generateContent<GodownStock>(prompt, godownStockSchema);
};

const loanOptionSchema = {
    type: Type.OBJECT,
    properties: {
        id: { type: Type.STRING },
        provider: { type: Type.STRING, description: "e.g., AgriBank, Farmers Co-op" },
        type: { type: Type.STRING, description: "e.g., Crop Loan, Machinery Loan" },
        interestRate: { type: Type.NUMBER },
        maxAmount: { type: Type.NUMBER },
        termMonths: { type: Type.NUMBER },
    },
    required: ["id", "provider", "type", "interestRate", "maxAmount", "termMonths"],
};

export const fetchLoanOptions = async (): Promise<LoanOption[]> => {
    const prompt = `Generate a list of 6 different agricultural loan options. Include a unique string ID for each.`;
    return generateContent<LoanOption>(prompt, loanOptionSchema);
};

const soilTestResultSchema = {
  type: Type.OBJECT,
  properties: {
    ph: { type: Type.NUMBER },
    nitrogen: { type: Type.NUMBER, description: "in kg/hectare" },
    phosphorus: { type: Type.NUMBER, description: "in kg/hectare" },
    potassium: { type: Type.NUMBER, description: "in kg/hectare" },
    recommendation: { type: Type.STRING, description: "Recommendations for soil improvement." },
    suitableCrops: {
        type: Type.ARRAY,
        items: {
            type: Type.STRING,
        },
        description: "A list of crops suitable for this soil."
    }
  },
  required: ["ph", "nitrogen", "phosphorus", "potassium", "recommendation", "suitableCrops"],
};

export const fetchSoilTestResult = async (): Promise<SoilTestResult | null> => {
    const prompt = `Generate a single, detailed soil test result for a farm plot. Include pH, N, P, K levels, a recommendation for improvement, and a list of suitable crops.`;
    return generateSingleObject<SoilTestResult>(prompt, soilTestResultSchema);
};

const advancedSoilTestResultSchema = {
  type: Type.OBJECT,
  properties: {
    ph: { type: Type.NUMBER },
    nitrogen: { type: Type.NUMBER, description: "in kg/hectare" },
    phosphorus: { type: Type.NUMBER, description: "in kg/hectare" },
    potassium: { type: Type.NUMBER, description: "in kg/hectare" },
    recommendation: { type: Type.STRING, description: "A brief, immediate recommendation for soil improvement." },
    suitableCrops: {
        type: Type.ARRAY,
        items: { type: Type.STRING },
        description: "A list of suitable crops for this soil."
    },
    detailedAnalysis: { type: Type.STRING, description: "A detailed paragraph explaining the implications of the soil metrics." },
    longTermStrategy: { type: Type.STRING, description: "A multi-point long-term strategy for soil health improvement over several seasons." },
    cropRecommendations: {
        type: Type.ARRAY,
        items: {
            type: Type.OBJECT,
            properties: {
                crop: { type: Type.STRING },
                reasoning: { type: Type.STRING, description: "A detailed reason why this crop is recommended based on the soil and user query." }
            },
            required: ["crop", "reasoning"],
        },
        description: "A list of specific crop recommendations with justifications."
    }
  },
  required: ["ph", "nitrogen", "phosphorus", "potassium", "recommendation", "suitableCrops", "detailedAnalysis", "longTermStrategy", "cropRecommendations"],
};

export const fetchAdvancedSoilAnalysis = async (query: string): Promise<AdvancedSoilTestResult | null> => {
   if (!API_KEY) return null;
   const prompt = `A farmer has a complex query about their soil. Analyze it deeply and provide a comprehensive plan.
   
   Farmer's Query: "${query}"
   
   Based on a typical soil sample for the conditions described, generate a detailed soil test result and an advanced analysis. Provide a detailed analysis, a long-term strategy, and specific crop recommendations with reasoning. Be thorough and thoughtful in your response.`;

   try {
    const response = await ai.models.generateContent({
        model: "gemini-2.5-pro",
        contents: prompt,
        config: {
            responseMimeType: "application/json",
            responseSchema: advancedSoilTestResultSchema,
            thinkingConfig: {
                thinkingBudget: 32768,
            },
        },
    });
    
    const jsonStr = response.text.trim();
    return JSON.parse(jsonStr) as AdvancedSoilTestResult;
  } catch (error) {
    console.error("Error generating advanced analysis from Gemini:", error);
    return null;
  }
}