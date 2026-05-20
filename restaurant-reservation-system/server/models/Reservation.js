
const mongoose = require("mongoose");

const reservationSchema = new mongoose.Schema({
  customerName: String,
  date: String,
  time: String,
  guests: Number,
  status: {
    type: String,
    default: "confirmed"
  }
});

module.exports = mongoose.model(
  "Reservation",
  reservationSchema
);
