import ECSModel from "../models/ECSIndividual.js";

// ✅ Calculate ECS Individual
export const ECS = async (req, res) => {
  const { Ts, Jr, Fm, email } = req.body;   // ✅ include email
  const userId = req.userId; // <-- from authMiddleware

  if (!userId || !email || Ts == null || Jr == null || Fm == null) {
    return res.status(400).json({ error: 'Missing required inputs' });
  }

  // Calculate ECS
  const ECS = (Ts * (1 - Jr)) / (8000 * Fm);

  try {
    const ecsEntry = new ECSModel({ userId, email, Ts, Jr, Fm, ECS });
    await ecsEntry.save();

    res.json({ success: true, ECS, saved: ecsEntry });
  } catch (err) {
    console.error("Error saving ECS:", err);
    res.status(500).json({ error: "Error saving ECS" });
  }
};

// ✅ Get ECS Individual Records
export const ECSResult = async (req, res) => {
  const userId = req.userId; // safer to use from middleware
  try {
    const ecsRecords = await ECSModel.find({ userId });
    res.json({ success: true, data: ecsRecords });
  } catch (error) {
    res.status(500).json({ error: 'Error fetching ECS records' });
  }
};