//USER SCHEMA AND MODEL
const mongoose = require("mongoose");
const userSchema = new mongoose.Schema(
  {
    email: {
      type: String,
      requried: true,
      unique: true,
      validate: {
        validator: (value) =>
          /^((?!\.)[\w\-_.]*[^.])(@\w+)(\.\w+(\.\w+)?[^.\W])$/.test(value),
        message: "email verification failed",
      },
    },
    password: { type: String, required: true },
    name: { type: String, required: true, minLength: 2, trim: true },
  },
  { versionKey: false, timestamps: true },
);
const User = mongoose.model("User", userSchema);

module.exports=User
