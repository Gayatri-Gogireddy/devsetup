const { runCLI } = require('../services/setupService');

exports.runSetup = async (req, res) => {
  try {
    const { repoUrl } = req.body;

    if (!repoUrl) {
      return res.status(400).json({
        success: false,
        message: "repoUrl is required"
      });
    }

    const output = await runCLI(repoUrl);

    res.json({
      success: true,
      data: output
    });

  } catch (err) {
    console.error("ERROR:", err);

    res.status(500).json({
      success: false,
      message: err.toString()
    });
  }
};