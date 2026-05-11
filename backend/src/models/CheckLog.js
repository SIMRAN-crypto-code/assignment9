const mongoose = require("mongoose");

const checkLogSchema = new mongoose.Schema(
  {
    passId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Pass",
    },
    checkInTime: Date,
    checkOutTime: Date,
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("CheckLog", checkLogSchema);