// Publishes firestore.rules to the Firebase project using the service account in
// GOOGLE_APPLICATION_CREDENTIALS. Run by .github/workflows/deploy-firestore-rules.yml.
import { readFileSync } from 'node:fs';
import { initializeApp, applicationDefault } from 'firebase-admin/app';
import { getSecurityRules } from 'firebase-admin/security-rules';

initializeApp({ credential: applicationDefault(), projectId: 'incremental-workout' });
const source = readFileSync(new URL('../firestore.rules', import.meta.url), 'utf8');
const ruleset = await getSecurityRules().releaseFirestoreRulesetFromSource(source);
console.log(`Firestore rules are live (ruleset ${ruleset.name}, created ${ruleset.createTime}).`);
