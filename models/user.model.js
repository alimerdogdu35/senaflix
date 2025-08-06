const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    userName: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },
    password: {
      type: String
    },
    email: {
      type: String
    },
    age: {
      type: Number
    },
    gender: {
      type: String
    },
    profiles:[{
      type:String
    }],
    // movies: [
    //   {
    //     type: mongoose.Schema.Types.ObjectId,
    //     ref: "Movie",
    //   },
    // ],
  },
  { timestamps: true }
);

module.exports = mongoose.model("User", userSchema);
