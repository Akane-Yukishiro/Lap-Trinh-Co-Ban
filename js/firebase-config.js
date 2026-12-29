const firebaseConfig = {
  apiKey: "AIzaSyDL07mOAUEgcni9CiV9mrUAYp5PezB3aok",
  authDomain: "mon3trcode.firebaseapp.com",
  projectId: "mon3trcode",
  storageBucket: "mon3trcode.firebasestorage.app",
  messagingSenderId: "100925065117",
  appId: "1:100925065117:web:d2eb6710f44d426c8c5174",
  measurementId: "G-6RE47SP3VE"
};

import { initializeApp } from 'https://www.gstatic.com/firebasejs/13.4.0/firebase-app.js';
import { getAuth, onAuthStateChanged, signInWithEmailAndPassword, createUserWithEmailAndPassword, signOut } from 'https://www.gstatic.com/firebasejs/13.4.0/firebase-auth.js';
import { getFirestore, doc, getDoc, setDoc, collection, getDocs, query, where } from 'https://www.gstatic.com/firebasejs/13.4.0/firebase-firestore.js';

const app = initializeApp(firebaseConfig), auth = getAuth(app), fs = getFirestore(app);
const ready = new Promise(done => { const stop = onAuthStateChanged(auth, u => { stop(); done(u); }); });
const rows = snap => snap.docs.map(d => ({ id: d.id, ...d.data() }));
let uid = null, seen = new Map();

async function profile(user) {
  const snap = await getDoc(doc(fs, 'users', user.uid));
  if (!snap.exists()) throw new Error('Tài khoản chưa được cấp quyền.');
  return { ...snap.data(), id: user.uid };
}
// Các bản ghi có thể ghi lên Firestore, dạng [đường dẫn, JSON]
function entries(db) {
  const list = [
    ...db.submissions.map(s => [`submissions/${s.id}`, { ...s, results: db.submissionResults.filter(r => r.submissionId === s.id) }]),
    ...db.feedback.map(f => [`feedback/${f.id}`, f])
  ];
  const own = db.users.find(u => u.id === uid);
  if (own) { const { id, ...data } = own; list.push([`users/${id}`, data]); }
  return list.map(([path, data]) => [path, JSON.stringify(data)]);
}
export async function load(db) {
  const user = await ready;
  const mine = user ? await profile(user) : null;
  const staff = mine && mine.role !== 'student';
  uid = mine?.id;
  const users = staff ? rows(await getDocs(collection(fs, 'users'))) : mine ? [mine] : [];
  const subs = !mine ? [] : rows(await getDocs(staff ? collection(fs, 'submissions') : query(collection(fs, 'submissions'), where('userId', '==', uid))));
  db.users = [...users, ...db.users.filter(a => !users.some(u => u.email === a.email))];
  db.submissions = subs.map(({ results, ...s }) => s).sort((a, b) => a.id - b.id);
  db.submissionResults = subs.flatMap(s => s.results || []);
  db.feedback = rows(await getDocs(collection(fs, 'feedback'))).sort((a, b) => a.id - b.id);
  seen = new Map(entries(db));
  return db;
}
// Chỉ ghi những bản ghi mới hoặc đã đổi
export async function save(db) {
  const changed = entries(db).filter(([path, json]) => seen.get(path) !== json);
  await Promise.all(changed.map(([path, json]) => setDoc(doc(fs, path), JSON.parse(json), { merge: true })));
  seen = new Map(entries(db));
}
export async function login(email, password) {
  const { user } = await signInWithEmailAndPassword(auth, email, password);
  return profile(user);
}
export async function register(name, email, password) {
  const { user } = await createUserWithEmailAndPassword(auth, email, password);
  const now = new Date().toISOString();
  await setDoc(doc(fs, 'users', user.uid), { name, email, role: 'student', active: true, createdAt: now, updatedAt: now });
  return profile(user);
}
export const logout = () => signOut(auth);
