
import ECSGlobalModel from "../models/ECSGlobal.js";

// ✅ Calculate ECS Global
export const ECSGlobal = async (req, res) => {
  const { G, P, A, email } = req.body;   // ✅ include email
  const userId = req.userId;

  console.log("userId:", userId, "email:", email, "G:", G, "P:", P, "A:", A);

  if (!userId || !email || G == null || P == null || A == null) {
    return res.status(400).json({ error: "Missing required inputs" });
  }

  // Calculate density and ECS
  const D = P / A;
  const ECS_Global = Math.pow(1 - G, 2) / D;

  try {
    const ecsGlobalEntry = new ECSGlobalModel({ userId, email, G, P, A, D, ECS_Global });
    await ecsGlobalEntry.save();

    res.json({ success: true, ECS_Global, saved: ecsGlobalEntry });
  } catch (err) {
    console.error("Error saving ECSGlobal:", err);
    res.status(500).json({ error: "Error saving ECSGlobal" });
  }
};

// ✅ Get ECS Global Records
export const ECSGlobalResult = async (req, res) => {
  const userId = req.userId; // use userId from middleware
  try {
    const ecsGlobalRecords = await ECSGlobalModel.find({ userId });
    res.json({ success: true, data: ecsGlobalRecords });
  } catch (error) {
    res.status(500).json({ error: "Error fetching ECS_Global records" });
  }
};