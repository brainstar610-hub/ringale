import { readFile, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';

const file = resolve('android/app/src/main/AndroidManifest.xml');
let xml;
try { xml = await readFile(file, 'utf8'); }
catch {
  console.error('Android project not found. Run: npx cap add android');
  process.exit(1);
}
const permissions = [
  'android.permission.INTERNET',
  'android.permission.RECORD_AUDIO',
  'android.permission.MODIFY_AUDIO_SETTINGS',
  'android.permission.VIBRATE',
  'android.permission.WAKE_LOCK',
  'android.permission.POST_NOTIFICATIONS'
];
for (const permission of permissions) {
  const tag = `<uses-permission android:name="${permission}" />`;
  if (!xml.includes(`android:name="${permission}"`)) {
    xml = xml.replace('<application', `${tag}\n    <application`);
  }
}
await writeFile(file, xml, 'utf8');
console.log('Ringalo Android permissions added to AndroidManifest.xml');
