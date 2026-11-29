import { jwtVerify, SignJWT } from "jose";

const getSigningKey = () => {
  const secret = process.env.NEXTAUTH_SECRET;
  if (!secret) {
    throw new Error("NEXTAUTH_SECRET must be configured to sign auth tokens");
  }

  return new TextEncoder().encode(secret);
};

const generateToken = async (userId: string) =>
  new SignJWT({ userId })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime("1d")
    .sign(getSigningKey());

const verifyMailToken = async (token: string) => {
  try {
    const { payload } = await jwtVerify(
      token,
      getSigningKey(),
      { algorithms: ["HS256"] }
    );
    if (typeof payload.userId !== "string") {
      return { valid: false as const, error: "Invalid token payload" };
    }

    return {
      valid: true as const,
      payload,
    };
  } catch (error) {
    return {
      valid: false as const,
      error: error instanceof Error ? error.message : "Invalid token",
    };
  }
};

const generateResetPasswordToken = (userId: string) => {
  // Generate the token based on user ID and purpose.
  const token = "your_token_generation_logic";
  const resetPasswordLink = `https://yourdomain.com/reset-password/${token}`;

  return `
            <h1>Reset Your Password</h1>
            <p>Click the link below to reset your password:</p>
            <a href="${resetPasswordLink}">${resetPasswordLink}</a>
          `;
};

export { generateResetPasswordToken, verifyMailToken, generateToken };
