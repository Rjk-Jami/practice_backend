// src/utils/crypto.ts
import * as crypto from "crypto";

import dotenv from "dotenv";

dotenv.config();

const ALGO = "aes-256-gcm";
const IV_LENGTH = 12; // 96-bit IV
const TAG_LENGTH = 16; // 128-bit Auth Tag

// Ensure APP_KEY exists and is valid
if (!process.env.APP_KEY) {
  throw new Error("APP_KEY is not set in environment variables");
}

const KEY = Buffer.from(process.env.APP_KEY, "hex");

if (KEY.length !== 32) {
  throw new Error("APP_KEY must be 32 bytes (64 hex characters in hex)");
}

/**
 * Encrypts a UTF-8 string using AES-256-GCM.
 * @param text Plaintext to encrypt
 * @returns Base64 string containing IV + AuthTag + Ciphertext
 */
export function encrypt(text: string): string {
  if (!text) throw new Error("Text to encrypt cannot be empty");

  const iv = crypto.randomBytes(IV_LENGTH); // 12-byte IV
  const cipher = crypto.createCipheriv(ALGO, KEY, iv);

  const ciphertext = Buffer.concat([
    cipher.update(text, "utf8"),
    cipher.final(),
  ]);
  const tag = cipher.getAuthTag();

  // Combine IV + AuthTag + Ciphertext
  const encryptedBuffer = Buffer.concat([iv, tag, ciphertext]);

  return encryptedBuffer.toString("base64");
}

/**
 * Decrypts a Base64 string produced by encrypt().
 * @param data Base64 string containing IV + AuthTag + Ciphertext
 * @returns Original UTF-8 plaintext
 */
export function decrypt(data: string): string {
  if (!data) throw new Error("Data to decrypt cannot be empty");

  const raw = Buffer.from(data, "base64");

  if (raw.length < IV_LENGTH + TAG_LENGTH) {
    throw new Error("Invalid encrypted data");
  }

  const iv = raw.subarray(0, IV_LENGTH);
  const tag = raw.subarray(IV_LENGTH, IV_LENGTH + TAG_LENGTH);
  const ciphertext = raw.subarray(IV_LENGTH + TAG_LENGTH);

  const decipher = crypto.createDecipheriv(ALGO, KEY, iv);
  decipher.setAuthTag(tag);

  const decrypted = Buffer.concat([
    decipher.update(ciphertext),
    decipher.final(),
  ]);
  return decrypted.toString("utf8");
}

// Example usage (for testing only)
// console.log("Encrypted:", encrypt("Hello World!"));
// console.log("Decrypted:", decrypt(encrypt("Hello World!")));
