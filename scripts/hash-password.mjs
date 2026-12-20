import crypto from "node:crypto";

const password = process.argv[2];
if (!password) {
  console.error('Usage: node scripts/hash-password.mjs "YOUR_PASSWORD"');
  process.exit(1);
}

const saltHex = crypto.randomBytes(16).toString("hex");
const hashHex = crypto.scryptSync(password, Buffer.from(saltHex, "hex"), 64).toString("hex");

console.log(`scrypt:${saltHex}:${hashHex}`);
