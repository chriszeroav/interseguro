import { analyze } from "../services/stats.service.js";
import { successEnvelope, errorEnvelope } from "../models/envelope.js";

export const handleAnalyze = (req, res) => {
  try {
    const { q, r } = req.body;
    const result = analyze({ q, r });
    res.status(200).json(successEnvelope(result));
  } catch (err) {
    res.status(422).json(errorEnvelope(err.message));
  }
};
