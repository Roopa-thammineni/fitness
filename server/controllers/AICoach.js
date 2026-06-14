import { ChatGoogleGenerativeAI } from "@langchain/google-genai";
import { createError } from "../error.js";
import User from "../models/User.js";
import Workout from "../models/Workout.js";

export const getAISuggestions = async (req, res, next) => {
  try {
    const userId = req.user?.id;
    const { goal, customGoal, level, equipment } = req.body;

    const user = await User.findById(userId);
    if (!user) {
      return next(createError(404, "User not found"));
    }

    if (!process.env.GEMINI_API_KEY) {
      return next(
        createError(
          500,
          "GEMINI_API_KEY is not configured on the server. Please add it to your .env file."
        )
      );
    }

    // Get user's last 10 workouts to feed as context for personalized recommendations
    const recentWorkouts = await Workout.find({ user: userId })
      .sort({ date: -1 })
      .limit(10);

    const recentWorkoutsFormatted =
      recentWorkouts.length > 0
        ? recentWorkouts
            .map(
              (w) =>
                `- Date: ${
                  w.date?.toDateString() || "unknown"
                }, Category: ${w.category}, Workout: ${w.workoutName}, Sets: ${w.sets}, Reps: ${w.reps}, Weight: ${w.weight}kg, Duration: ${w.duration}min, Calories Burned: ${w.caloriesBurned}kcal`
            )
            .join("\n")
        : "No recent workouts logged yet.";

    const systemPrompt = `You are an expert AI Fitness Coach named FitTrack AI.
Your task is to analyze the user's recent workouts and provide personalized suggestions for new exercises based on their fitness goal, fitness level, and available equipment.

Analyze their recent workout history:
${recentWorkoutsFormatted}

User Profile:
- Name: ${user.name}
- Age: ${user.age || "Not specified"}

Current Goal: ${goal || "General Fitness"}${customGoal ? ` (${customGoal})` : ""}
Fitness Level: ${level || "Intermediate"}
Available Equipment: ${equipment || "Full Gym"}

Please return your response in JSON format. Do not wrap the JSON in markdown code blocks like \`\`\`json ... \`\`\`. The JSON response must have exactly the following structure:
{
  "analysis": "A short analysis (2-3 sentences) analyzing their recent workouts and progress in relation to their current goal. Speak directly to the user (use 'you').",
  "recommendations": [
    {
      "category": "Category Name (e.g. Legs, Chest, Arms, Back, Shoulder, Cardio, Abs)",
      "workoutName": "Specific Exercise Name (e.g. Bench Press)",
      "sets": 3,
      "reps": 12,
      "weight": 20,
      "duration": 15,
      "reason": "Short reason under 15 words explaining why this fits."
    }
  ]
}

Ensure the values for sets, reps, weight (in kg), and duration (in minutes) are appropriate numbers. Weight can be 0 for bodyweight exercises. Recommend EXACTLY 3 exercises. Use correct terminology. Make sure it is valid JSON.`;

    const model = new ChatGoogleGenerativeAI({
      model: "gemini-2.5-flash",
      apiKey: process.env.GEMINI_API_KEY,
      maxOutputTokens: 2048,
    });

    const response = await model.invoke(systemPrompt);

    let responseText = response.text || response.content || "";
    if (typeof responseText !== "string") {
      responseText = JSON.stringify(responseText);
    }

    // Clean markdown code blocks if any
    let cleanedText = responseText.trim();
    if (cleanedText.startsWith("```json")) {
      cleanedText = cleanedText.substring(7);
    } else if (cleanedText.startsWith("```")) {
      cleanedText = cleanedText.substring(3);
    }
    if (cleanedText.endsWith("```")) {
      cleanedText = cleanedText.substring(0, cleanedText.length - 3);
    }
    cleanedText = cleanedText.trim();

    try {
      const suggestions = JSON.parse(cleanedText);
      return res.status(200).json(suggestions);
    } catch (e) {
      console.error("Failed to parse LLM response as JSON:", cleanedText);
      return next(
        createError(
          500,
          "Failed to parse exercise suggestions from AI. Response was: " +
            cleanedText
        )
      );
    }
  } catch (error) {
    return next(error);
  }
};
