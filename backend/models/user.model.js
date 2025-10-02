import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    fullname: {
      type: String,  // 'Type' به 'type' تغییر یافت
      required: true,
    },
    email: {
      type: String,
      required: [true, 'Email is required'],
    },
    password: {
      type: String,
      required: true,
    },
    confirmPassword: {
      type: String
      
    },
  },
  { timestamps: true }  // 'Timestamp' به 'timestamps' تغییر یافت
);

const User = mongoose.model("User", userSchema);
export default  User;
