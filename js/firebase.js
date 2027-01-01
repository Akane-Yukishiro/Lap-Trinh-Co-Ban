// Cấu hình lấy ở Firebase console → Project settings → Your apps → Web
import './firebase-config.js';
import { initializeApp } from 'https://www.gstatic.com/firebasejs/13.5.1/firebase-app.js';
import { getAuth, onAuthStateChanged, signInWithEmailAndPassword, createUserWithEmailAndPassword, signOut, setPersistence, browserLocalPersistence, browserSessionPersistence, signInWithPopup, GoogleAuthProvider, GithubAuthProvider, sendPasswordResetEmail } from 'https://www.gstatic.com/firebasejs/13.5.1/firebase-auth.js';
import { getFirestore, doc, getDoc, setDoc, collection, getDocs, query, where, deleteDoc } from 'https://www.gstatic.com/firebasejs/13.5.1/firebase-firestore.js';

const app = initializeApp(window.FIREBASE_CONFIG), auth = getAuth(app), fs = getFirestore(app);
const ready = new Promise(done => { const stop = onAuthStateChanged(auth, u => { stop(); done(u); }); });
const rows = snap => snap.docs.map(d => ({ id: d.id, ...d.data() }));
let uid = null, isAdmin = false, seen = new Map();

async function profile(user, name) {
  const ref = doc(fs, 'users', user.uid);
  let snap = await getDoc(ref);
  if (!snap.exists()) {
    const email = user.email || user.providerData.find(p => p.email)?.email;
    const now = new Date().toISOString();
    await setDoc(ref, { name: name || user.displayName || email.split('@')[0], email, role: 'student', active: true, createdAt: now, updatedAt: now });
    snap = await getDoc(ref);
  }
  if (!snap.data().active) { await signOut(auth); throw new Error('Tài khoản đã bị khóa.'); }
  return { ...snap.data(), id: user.uid };
}
// Các bản ghi có thể ghi lên Firestore, dạng [đường dẫn, JSON]
function entries(db) {
  const list = [
    ...db.submissions.map(s => [`submissions/${s.id}`, { ...s, results: db.submissionResults.filter(r => r.submissionId === s.id) }]),
    ...(db.feedbacks || []).map(f => [`feedback/${f.id}`, f])
  ];
  for (const u of db.users) {
    if (u.id === uid || (isAdmin && typeof u.id === 'string')) { const { id, ...data } = u; list.push([`users/${id}`, data]); }
  }
  return list.map(([path, data]) => [path, JSON.stringify(data)]);
}
export async function load(db) {
  const user = await ready;
  const mine = user ? await profile(user) : null;
  const staff = mine && mine.role !== 'student';
  uid = mine?.id;
  isAdmin = mine?.role === 'admin';
  const users = staff ? rows(await getDocs(collection(fs, 'users'))) : mine ? [mine] : [];
  const subs = !mine ? [] : rows(await getDocs(staff ? collection(fs, 'submissions') : query(collection(fs, 'submissions'), where('userId', '==', uid))));
  db.users = [...users, ...db.users.filter(a => !users.some(u => u.email === a.email))];
  db.submissions = subs.map(({ results, ...s }) => s).sort((a, b) => a.id - b.id);
  db.submissionResults = subs.flatMap(s => s.results || []);
  db.feedbacks = rows(await getDocs(collection(fs, 'feedback'))).sort((a, b) => b.id - a.id);
  seen = new Map(entries(db));
  return db;
}
// Chỉ ghi những bản ghi mới hoặc đã đổi
export async function save(db) {
  const changed = entries(db).filter(([path, json]) => seen.get(path) !== json);
  await Promise.all(changed.map(([path, json]) => setDoc(doc(fs, path), JSON.parse(json), { merge: true })));
  const now = new Map(entries(db));
  await Promise.all([...seen.keys()].filter(p => p.startsWith('feedback/') && !now.has(p)).map(p => deleteDoc(doc(fs, p))));
  seen = now;
}
export const current = () => uid;
export async function login(email, password, keep) {
  await setPersistence(auth, keep ? browserLocalPersistence : browserSessionPersistence);
  return profile((await signInWithEmailAndPassword(auth, email, password)).user);
}
export async function register(name, email, password) {
  return profile((await createUserWithEmailAndPassword(auth, email, password)).user, name);
}
export async function social(github) {
  const p = github ? new GithubAuthProvider() : new GoogleAuthProvider();
  return profile((await signInWithPopup(auth, p)).user);
}
export const reset = email => sendPasswordResetEmail(auth, email);
export const logout = () => signOut(auth);
