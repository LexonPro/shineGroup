/**
 * Safe CLI utility to create an admin or superadmin account without exposing any HTTP endpoint.
 * Usage:
 *   ADMIN_USERNAME=owner ADMIN_PASSWORD='YourStrongPassword!1' node scripts/createAdmin.js --role=superadmin
 */
const dotenv = require('dotenv');
const readline = require('readline');

dotenv.config();

const { connectDB, closeDB } = require('../config/db');
const Admin = require('../models/Admin');
const { validatePasswordStrength, USERNAME_REGEX, EMAIL_REGEX } = require('../utils/sanitize');

const parseRoleArg = () => {
  const roleArg = process.argv.find((arg) => arg.startsWith('--role='));
  const role = roleArg ? roleArg.split('=')[1].trim().toLowerCase() : 'superadmin';
  if (role !== 'superadmin' && role !== 'admin') {
    throw new Error('Invalid --role value. Allowed values: superadmin, admin.');
  }
  return role;
};

const promptHidden = (question) =>
  new Promise((resolve) => {
    const rl = readline.createInterface({
      input: process.stdin,
      output: process.stdout,
      terminal: true,
    });

    process.stdout.write(question);
    const stdin = process.stdin;
    const onData = (char) => {
      const str = char.toString('utf8');
      if (str === '\n' || str === '\r' || str === '\u0004') {
        stdin.removeListener('data', onData);
      } else {
        readline.clearLine(process.stdout, 0);
        readline.cursorTo(process.stdout, 0);
        process.stdout.write(`${question}${'*'.repeat(rl.line.length)}`);
      }
    };
    stdin.on('data', onData);
    rl.question('', (answer) => {
      stdin.removeListener('data', onData);
      process.stdout.write('\n');
      rl.close();
      resolve(answer);
    });
  });

const promptText = (question) =>
  new Promise((resolve) => {
    const rl = readline.createInterface({
      input: process.stdin,
      output: process.stdout,
    });
    rl.question(question, (answer) => {
      rl.close();
      resolve(answer.trim());
    });
  });

const main = async () => {
  const mongoUri = (process.env.MONGO_URI || '').trim();
  if (!mongoUri) {
    throw new Error('MONGO_URI must be set in environment or backend/.env.');
  }

  const role = parseRoleArg();
  const username = ((process.env.ADMIN_USERNAME || (await promptText('Username: '))).trim()).toLowerCase();
  if (!USERNAME_REGEX.test(username)) {
    throw new Error('Username must be 3-40 characters using only letters, numbers, dots, underscores, or hyphens.');
  }

  const name = (process.env.ADMIN_NAME || (await promptText('Display Name (default: Administrator): ')) || 'Administrator').trim();
  const rawEmail = (process.env.ADMIN_EMAIL || (await promptText('Email (optional): '))).trim().toLowerCase();
  if (rawEmail && !EMAIL_REGEX.test(rawEmail)) {
    throw new Error('Provided email address is invalid.');
  }

  const password = process.env.ADMIN_PASSWORD || (await promptHidden('Password (12-72 chars, upper/lower/digit/symbol): '));
  const passwordError = validatePasswordStrength(password);
  if (passwordError) {
    throw new Error(passwordError);
  }

  await connectDB(mongoUri);

  const existing = await Admin.findOne({ username });
  if (existing) {
    throw new Error(`An admin account with username "${username}" already exists.`);
  }

  await Admin.create({
    username,
    password,
    name,
    email: rawEmail || undefined,
    role,
    isActive: true,
  });

  console.log(`[CREATE ADMIN] Successfully created ${role} account.`);
};

main()
  .catch((err) => {
    console.error(`[CREATE ADMIN ERROR] ${err.message}`);
    process.exitCode = 1;
  })
  .finally(async () => {
    await closeDB().catch(() => {});
  });
