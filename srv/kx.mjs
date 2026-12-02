// matoorqa: jednorazowe przekazanie klucza paczki do sesji budującej. Wynik zaszyfrowany kluczem publicznym z kx.pub, plik usuwany zaraz potem.
import admin from 'firebase-admin';
import crypto from 'node:crypto';
import fs from 'node:fs';
admin.initializeApp({ credential: admin.credential.cert(JSON.parse(process.env.FIREBASE_SA)) });
const d = (await admin.firestore().doc('keys/app').get()).data() || {};
if (!d.k) { console.log('brak klucza'); process.exit(1); }
const pub = fs.readFileSync(new URL('./kx.pub', import.meta.url), 'utf8');
const enc = crypto.publicEncrypt({ key: pub, padding: crypto.constants.RSA_PKCS1_OAEP_PADDING, oaepHash: 'sha256' }, Buffer.from(d.k));
fs.writeFileSync(new URL('./kx.out', import.meta.url), enc.toString('base64'));
console.log('ok', enc.length);
