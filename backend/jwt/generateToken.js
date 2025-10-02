import jwt from "jsonwebtoken";

const createTokenAndSaveCookie = (userId, res) => {
  const token = jwt.sign({ userId }, process.env.JWT_TOKEN, {
    expiresIn: '10d', // اصلاح شده به expiresIn
  });

  res.cookie("jwt", token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production", // در محیط تولید باید true باشد
    sameSite: "strict",
  });
};

export default createTokenAndSaveCookie;
