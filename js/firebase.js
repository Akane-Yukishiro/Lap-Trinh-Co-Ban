// Cấu hình lấy ở Firebase console → Project settings → Your apps → Web
import './firebase-config.js';
import { initializeApp } from 'https://www.gstatic.com/firebasejs/13.5.1/firebase-app.js';
import { getAuth, onAuthStateChanged, signInWithEmailAndPassword, createUserWithEmailAndPassword, signOut, setPersistence, browserLocalPersistence, browserSessionPersistence, signInWithPopup, GoogleAuthProvider, GithubAuthProvider, sendPasswordResetEmail } from 'https://www.gstatic.com/firebasejs/13.5.1/firebase-auth.js';
import { getFirestore, doc, getDoc, setDoc, collection, getDocs, query, where, deleteDoc, addDoc, updateDoc, arrayUnion, onSnapshot, orderBy, limitToLast, serverTimestamp, writeBatch } from 'https://www.gstatic.com/firebasejs/13.5.1/firebase-firestore.js';

const app = initializeApp(window.FIREBASE_CONFIG), auth = getAuth(app), fs = getFirestore(app);
const ready = new Promise(done => { const stop = onAuthStateChanged(auth, u => { stop(); done(u); }); });
const rows = snap => snap.docs.map(d => ({ id: d.id, ...d.data() }));
let uid = null, self = null, isAdmin = false, seen = new Map();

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
  self = mine;
  isAdmin = mine?.role === 'admin';
  const users = staff ? rows(await getDocs(collection(fs, 'users'))) : mine ? [mine] : [];
  const subs = !mine ? [] : rows(await getDocs(staff ? collection(fs, 'submissions') : query(collection(fs, 'submissions'), where('userId', '==', uid))));
  db.users = [...users, ...db.users.filter(a => !users.some(u => u.email === a.email))];
  db.submissions = subs.map(({ results, ...s }) => s).sort((a, b) => a.id - b.id);
  db.submissionResults = subs.flatMap(s => s.results || []);
  db.feedbacks = rows(await getDocs(collection(fs, 'feedback'))).sort((a, b) => b.id - a.id);
  // Lớp học cho các trang giảng viên; nếu chưa dán rules mới thì giữ dữ liệu cũ, không làm hỏng trang khác
  if (mine) try { db.classes = rows(await getDocs(collection(fs, 'classes'))); } catch (e) { console.error('Lớp học:', e); }
  // Danh bạ công khai (chỉ tên + vai trò, không có email) để tìm người nhắn riêng
  if (mine) try {
    const ref = doc(fs, 'directory', uid), old = (await getDoc(ref)).data();
    if (old?.name !== mine.name || old?.role !== mine.role) await setDoc(ref, { name: mine.name, role: mine.role });
  } catch (e) { console.error('Danh bạ:', e); }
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

// ===== TRÒ CHUYỆN: chat tổng, kênh lớp, tin nhắn riêng; cập nhật trực tiếp =====
// Mã phòng: 'g' = chat tổng, 'c:<mã lớp>' = kênh lớp, 'd:<uid>_<uid>' = nhắn riêng
function roomOf(room) {
  const id = room.slice(2);
  if (room[0] === 'c') return collection(fs, 'classes', id, 'messages');
  if (room[0] === 'd') return collection(fs, 'dms', id, 'messages');
  return collection(fs, 'general');
}
export const dmRoom = other => 'd:' + [uid, other].sort().join('_');
export const watchClasses = (next, fail) => onSnapshot(collection(fs, 'classes'), { includeMetadataChanges: true },
  snap => next(snap.docs.map(d => ({ ...d.data(), id: d.id, pending: d.metadata.hasPendingWrites }))), fail);
export const watchDms = (next, fail) =>
  onSnapshot(query(collection(fs, 'dms'), where('members', 'array-contains', uid)), snap => next(rows(snap)), fail);
export function watchPeople(next, fail) {
  if (self.role !== 'student') return onSnapshot(collection(fs, 'users'), snap => next(rows(snap)), fail);
  // Sinh viên: danh bạ công khai, cộng hồ sơ giảng viên (có Gmail để tìm)
  let all = [], staff = [];
  const send = () => next([...new Map([...all, ...staff].map(p => [p.id, p])).values()]);
  onSnapshot(collection(fs, 'directory'), snap => { all = rows(snap); send(); }, fail);
  onSnapshot(query(collection(fs, 'users'), where('role', '==', 'teacher')), snap => { staff = rows(snap); send(); }, fail);
}
export const watchMessages = (room, next, fail) =>
  onSnapshot(query(roomOf(room), orderBy('createdAt'), limitToLast(100)), snap => next(rows(snap)), fail);
export function createClass(name) {
  const ref = doc(collection(fs, 'classes'));
  return { id: ref.id, done: setDoc(ref, { name, teacherId: uid, studentIds: [], createdAt: serverTimestamp() }) };
}
export const joinClass = classId => updateDoc(doc(fs, 'classes', classId), { studentIds: arrayUnion(uid) });
export function sendMessage(room, text) {
  const msg = { userId: uid, userName: self.name, text, createdAt: serverTimestamp() };
  if (room[0] !== 'd') return addDoc(roomOf(room), msg);
  // Tin riêng: ghi cuộc trò chuyện và tin nhắn cùng một lượt
  const id = room.slice(2), batch = writeBatch(fs);
  batch.set(doc(fs, 'dms', id), { members: id.split('_'), last: text, updatedAt: serverTimestamp() });
  batch.set(doc(roomOf(room)), msg);
  return batch.commit();
}
