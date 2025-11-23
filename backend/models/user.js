import mongoose from "mongoose";

const userSchemaDef = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    min: [4, "Name must be at least 4 characters"]
  },
  email: {
    type: String,
    unique: true,
    required: true
  },
  password: {
    type: String,
    required: true,
    min: [6, "At least 6 digits required"]
  },
  mobile: {
    type: String,
    unique:true,
    required: true
  },
  gender: {
    type: String,
    required: true
  },
  age: {
    type: Number,
    required: true
  },
  accept: {
    type: Boolean,
    default: false,
    required: true
  }
}, { timestamps: true });

const UserSchema = mongoose.model("User", userSchemaDef);
export default UserSchema;