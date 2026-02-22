import * as jwt from "jsonwebtoken";
export const jwt_secret = process.env.JWT_SECRET || "default-token-checker";

export const generateToken = (payload: object, expiresIn: number | string) => {
  const options: jwt.SignOptions = {
    expiresIn: expiresIn as jwt.SignOptions["expiresIn"],
  };
  const token = jwt.sign(payload, jwt_secret, options);
  return token;
};
