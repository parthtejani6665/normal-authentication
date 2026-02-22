const jwt = require("jsonwebtoken");

const user = {
  id: 1,
  email: "test@gmail.com",
  password: "123456",
  role: "admin"
};

let refreshTokens = [];

console.log("JWT_SECRET:", process.env.JWT_SECRET);
console.log("JWT_REFRESH_SECRET:", process.env.JWT_REFRESH_SECRET);

exports.login = (req, res) => {
  const { email, password } = req.body;

  // 1️⃣ Check user
  if (email !== user.email || password !== user.password) {
    return res.status(401).json({ message: "Invalid credentials" });
  }

  // 2️⃣ Create access token
  const accessToken = jwt.sign(
    { id: user.id, role: user.role },
    process.env.JWT_SECRET,
    { expiresIn: "15m" }
  );

  // 3️⃣ Create refresh token
  const refreshToken = jwt.sign(
    { id: user.id },
    process.env.JWT_REFRESH_SECRET,
    { expiresIn: "7d" }
  );

  refreshTokens.push(refreshToken);

  // 4️⃣ Send tokens
  res.json({
    accessToken,
    refreshToken
  });
};
