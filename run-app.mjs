import {execSync} from 'child_process';
import fs from 'fs';
import path from 'path';
import {fileURLToPath} from 'url';
import os from 'os';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const validEnvironments = ['development', 'qa', 'preproduction', 'production'];
const [platform, mode, environment] = process.argv.slice(2);
const isWindows = os.platform() === 'win32';
const envFile = isWindows
  ? `$env:ENVFILE=".env.${environment}";`
  : `ENVFILE=.env.${environment}`;
const PLATFORM = {ANDROID: 'android', IOS: 'ios'};

try {
  console.log('⚠️  Valid Environments:');
  validEnvironments.forEach(environment => console.log(`  ✅ ${environment}`));
  console.log('\nExample usage:');
  console.log('npm run android:debug development');
  console.log('npm run android:release preproduction');
  console.log('npm run ios:debug qa');
  console.log('npm run ios:release production\n');
  const file = `.env.${environment}`;
  if (!fs.existsSync(path.join(__dirname, file))) {
    console.error(`❌ File not found in project root: ${file}`);
    process.exit(1);
  }
  const listCommand = {
    [PLATFORM.IOS]: `${envFile} && npx react-native run-ios --mode=${mode} --scheme ${environment}`,
    [PLATFORM.ANDROID]: `${envFile} && npx react-native run-android --mode=${`${environment}${mode}`}`,
  };
  const command = listCommand[platform];
  console.log(`🚀 Running: ${command}\n`);
  execSync(command, {stdio: 'inherit'});
} catch (error) {
  console.error(`\n💥 Error: ${error.message}`);
  process.exit(1);
}
