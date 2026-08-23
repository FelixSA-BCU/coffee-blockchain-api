export function validateTransaction(req, res, next) {
  const { sender, recipient, batchId, weightKg } = req.body;

  if (
    !sender ||
    !recipient ||
    !batchId ||
    weightKg === undefined
  ) {
    return res.status(400).json({
      error: "Missing required transaction fields"
    });
  }

  next();
}