import Appointment from "../models/appointment.js";
import { io } from "../server.js";
import { GoogleGenAI } from "@google/genai";

const GEMINI_API_KEY = process.env.GEMINI_API_KEY;

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

export const generateSummary = async (appointmentId, notes) => {
  try {
    const prompt = `
    You are a professional medical assistant.

    Analyze the patient's symptoms and generate a structured response.

    Symptoms:
    ${notes}

    Provide output in this format:

    Summary:
    - Write a clear 2-3 line summary of the condition.

    Possible Cause:
    - What might be causing this?

    Precautions:
    - What should the patient do immediately?

    Prevention:
    - How can this be avoided in the future?

    Keep it simple, medically helpful, and concise.
    `;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
    });

    const summary = response.text?.trim() || "No summary generated";

    // update DB
    const updatedAppointment = await Appointment.findByIdAndUpdate(
      appointmentId,
      {
        summary,
        summaryStatus: "completed",
      },
      { new: true },
    );

    // emit update event
    io.emit("summaryUpdated", updatedAppointment);
  } catch (error) {
    console.log("AI ERROR:", error);

    await Appointment.findByIdAndUpdate(appointmentId, {
      summaryStatus: "failed",
    });

    io.emit("summaryFailed", { appointmentId });
  }
};
