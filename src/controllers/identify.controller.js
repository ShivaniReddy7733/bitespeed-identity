const identifyService = require("../services/identify.service");

exports.identifyContact = async (req, res) => {
  try {
    const { email, phoneNumber } = req.body;

    const result = await identifyService.processIdentity(email, phoneNumber);

    return res.status(200).json({
      contact: result
    });
  } catch (error) {
    console.error("Error in identifyContact:", error);
    return res.status(500).json({
      error: "Internal Server Error"
    });
  }
};