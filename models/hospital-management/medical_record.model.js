import mongoose from "mongoose";

const medicalRecords = new mongoose.Schema({}, { timestamps: true });

export const MedicalRecord = mongoose.model("MedicalRecord", medicalRecords);
