// Diário de um Relacionamento: camada de dados.
// Firebase (login Google + Firestore) no endereço real; modo de demonstração (?demo=1) guarda tudo neste aparelho
// e simula as duas pessoas do casal, com as mesmas regras de privacidade.

const FB_CONFIG = {
  apiKey: "AIzaSyBTu0G90ulid3iJcu5LWHooEYp7DEicoVc",
  authDomain: "ayahuasca-a9c8c.firebaseapp.com",
  projectId: "ayahuasca-a9c8c",
  storageBucket: "ayahuasca-a9c8c.firebasestorage.app",
  messagingSenderId: "629281826261",
  appId: "1:629281826261:web:395f6a9e4167da6398c95c"
};
const V = "10.12.2";
const U = "casal_usuarios", C = "casal_casais";

export async function criarStore(demo) {
  return demo ? storeDemo() : storeFirebase();
}

// ---------- Firebase ----------
async function storeFirebase() {
  const { initializeApp } = await import(`https://www.gstatic.com/firebasejs/${V}/firebase-app.js`);
  const A = await import(`https://www.gstatic.com/firebasejs/${V}/firebase-auth.js`);
  const F = await import(`https://www.gstatic.com/firebasejs/${V}/firebase-firestore.js`);
  const app = initializeApp(FB_CONFIG, "casal");
  const auth = A.getAuth(app);
  const db = F.getFirestore(app);
  const prov = new A.GoogleAuthProvider();
  prov.setCustomParameters({ prompt: "select_account" });
  const lista = s => s.docs.map(d => ({ id: d.id, ...d.data() }));
  return {
    demo: false,
    aoMudarUsuario(cb) {
      A.getRedirectResult(auth).catch(() => {});
      return A.onAuthStateChanged(auth, u => cb(u ? { uid: u.uid, nome: u.displayName || "", email: u.email || "" } : null));
    },
    async entrar() {
      try { await A.signInWithPopup(auth, prov); }
      catch (e) {
        if (e && (e.code === "auth/popup-blocked" || e.code === "auth/operation-not-supported-in-this-environment")) await A.signInWithRedirect(auth, prov);
        else throw e;
      }
    },
    sair: () => A.signOut(auth),
    async perfil(uid) { const s = await F.getDoc(F.doc(db, U, uid)); return s.exists() ? s.data() : null; },
    salvarPerfil: (uid, d) => F.setDoc(F.doc(db, U, uid), d, { merge: true }),
    async criarCasal(uid, nome, cid) {
      await F.setDoc(F.doc(db, C, cid), { membros: [uid], nomes: { [uid]: nome }, criadoEm: Date.now() });
      return cid;
    },
    async entrarCasal(cid, uid, nome) {
      const ref = F.doc(db, C, cid);
      const s = await F.getDoc(ref);
      if (!s.exists()) throw new Error("nao_achei");
      const d = s.data();
      if (d.membros.includes(uid)) return;
      if (d.membros.length >= 2) throw new Error("cheio");
      await F.updateDoc(ref, { membros: [...d.membros, uid], nomes: { ...d.nomes, [uid]: nome } });
    },
    ouvirCasal: (cid, cb, err) => F.onSnapshot(F.doc(db, C, cid), s => cb(s.exists() ? s.data() : null), err),
    atualizarCasal: (cid, campos) => F.updateDoc(F.doc(db, C, cid), campos),
    ouvirLista: (cid, col, cb, err) => F.onSnapshot(F.collection(db, C, cid, col), s => cb(lista(s)), err),
    salvarItem: (cid, col, id, d) => F.setDoc(F.doc(db, C, cid, col, id), d, { merge: true }),
    apagarItem: (cid, col, id) => F.deleteDoc(F.doc(db, C, cid, col, id)),
    ouvirComum: (cid, id, cb, err) => F.onSnapshot(F.doc(db, C, cid, "comum", id), s => cb(s.exists() ? s.data() : null), err),
    salvarComum: (cid, id, d) => F.setDoc(F.doc(db, C, cid, "comum", id), d, { merge: true }),
    somarTemas(cid, semana, temas) {
      const inc = {}; temas.forEach(t => inc[t] = F.increment(1));
      return F.setDoc(F.doc(db, C, cid, "comum", "temas"), { semanas: { [semana]: inc } }, { merge: true });
    },
    async listarPriv(cid, uid, col) { return lista(await F.getDocs(F.collection(db, C, cid, "privado", uid, col))); },
    async lerPriv(cid, uid, col, id) { const s = await F.getDoc(F.doc(db, C, cid, "privado", uid, col, id)); return s.exists() ? s.data() : null; },
    salvarPriv: (cid, uid, col, id, d) => F.setDoc(F.doc(db, C, cid, "privado", uid, col, id), d),
    apagarPriv: (cid, uid, col, id) => F.deleteDoc(F.doc(db, C, cid, "privado", uid, col, id))
  };
}

// ---------- Demonstração (tudo neste aparelho) ----------
function storeDemo() {
  const K = "casal-demo-v1";
  const ler = () => { try { return JSON.parse(localStorage.getItem(K)) || {}; } catch (e) { return {}; } };
  let banco = ler();
  const ouvintes = new Set();
  const gravar = () => { localStorage.setItem(K, JSON.stringify(banco)); ouvintes.forEach(f => f()); };
  window.addEventListener("storage", e => { if (e.key === K) { banco = ler(); ouvintes.forEach(f => f()); } });
  const PESSOAS = { "demo-a": "Ana", "demo-b": "Rafa" };
  let atual = sessionStorage.getItem("casal-demo-quem");
  let cbUser = null;
  const eu = () => atual;
  const pega = (p) => p.split("/").reduce((o, k) => (o && o[k] !== undefined ? o[k] : undefined), banco);
  const poe = (p, v) => { const ks = p.split("/"); let o = banco; ks.slice(0, -1).forEach(k => { o = o[k] = o[k] || {}; }); if (v === undefined) delete o[ks[ks.length - 1]]; else o[ks[ks.length - 1]] = v; gravar(); };
  const membro = cid => { const c = pega(`${C}/${cid}/_doc`); return c && c.membros.includes(eu()); };
  const negar = () => { const e = new Error("permission-denied"); e.code = "permission-denied"; throw e; };
  const assina = (f) => { const g = () => { try { f(); } catch (e) {} }; ouvintes.add(g); setTimeout(g, 0); return () => ouvintes.delete(g); };
  const mesclar = (a, b) => { const r = { ...(a || {}) }; for (const k in b) r[k] = (b[k] && typeof b[k] === "object" && !Array.isArray(b[k])) ? mesclar(r[k], b[k]) : b[k]; return r; };
  return {
    demo: true, pessoas: PESSOAS,
    trocar(uid) { atual = uid; sessionStorage.setItem("casal-demo-quem", uid); cbUser && cbUser(uid ? { uid, nome: PESSOAS[uid], email: "" } : null); },
    zerar() { banco = {}; gravar(); },
    aoMudarUsuario(cb) { cbUser = cb; setTimeout(() => cb(atual ? { uid: atual, nome: PESSOAS[atual], email: "" } : null), 0); return () => {}; },
    async entrar() {},
    async sair() { this.trocar(null); },
    async perfil(uid) { if (uid !== eu()) negar(); return pega(`${U}/${uid}`) || null; },
    async salvarPerfil(uid, d) { if (uid !== eu()) negar(); poe(`${U}/${uid}`, mesclar(pega(`${U}/${uid}`), d)); },
    async criarCasal(uid, nome, cid) { poe(`${C}/${cid}/_doc`, { membros: [uid], nomes: { [uid]: nome }, criadoEm: Date.now() }); return cid; },
    async entrarCasal(cid, uid, nome) {
      const c = pega(`${C}/${cid}/_doc`);
      if (!c) throw new Error("nao_achei");
      if (c.membros.includes(uid)) return;
      if (c.membros.length >= 2) throw new Error("cheio");
      poe(`${C}/${cid}/_doc`, { ...c, membros: [...c.membros, uid], nomes: { ...c.nomes, [uid]: nome } });
    },
    ouvirCasal(cid, cb) { return assina(() => { if (!membro(cid)) negar(); cb(pega(`${C}/${cid}/_doc`) || null); }); },
    async atualizarCasal(cid, campos) {
      if (!membro(cid)) negar();
      const c = { ...pega(`${C}/${cid}/_doc`) };
      for (const k in campos) { const ks = k.split("."); let o = c; ks.slice(0, -1).forEach(x => { o[x] = { ...(o[x] || {}) }; o = o[x]; }); o[ks[ks.length - 1]] = campos[k]; }
      poe(`${C}/${cid}/_doc`, c);
    },
    ouvirLista(cid, col, cb) { return assina(() => { if (!membro(cid)) negar(); const o = pega(`${C}/${cid}/${col}`) || {}; cb(Object.keys(o).map(id => ({ id, ...o[id] }))); }); },
    async salvarItem(cid, col, id, d) { if (!membro(cid)) negar(); poe(`${C}/${cid}/${col}/${id}`, mesclar(pega(`${C}/${cid}/${col}/${id}`), d)); },
    async apagarItem(cid, col, id) { if (!membro(cid)) negar(); poe(`${C}/${cid}/${col}/${id}`, undefined); },
    ouvirComum(cid, id, cb) { return assina(() => { if (!membro(cid)) negar(); cb(pega(`${C}/${cid}/comum/${id}`) || null); }); },
    async salvarComum(cid, id, d) { if (!membro(cid)) negar(); poe(`${C}/${cid}/comum/${id}`, mesclar(pega(`${C}/${cid}/comum/${id}`), d)); },
    async somarTemas(cid, semana, temas) {
      if (!membro(cid)) negar();
      const t = pega(`${C}/${cid}/comum/temas`) || { semanas: {} };
      const s = (t.semanas[semana] = t.semanas[semana] || {});
      temas.forEach(x => s[x] = (s[x] || 0) + 1);
      poe(`${C}/${cid}/comum/temas`, t);
    },
    async listarPriv(cid, uid, col) { if (uid !== eu() || !membro(cid)) negar(); const o = pega(`${C}/${cid}/privado/${uid}/${col}`) || {}; return Object.keys(o).map(id => ({ id, ...o[id] })); },
    async lerPriv(cid, uid, col, id) { if (uid !== eu() || !membro(cid)) negar(); return pega(`${C}/${cid}/privado/${uid}/${col}/${id}`) || null; },
    async salvarPriv(cid, uid, col, id, d) { if (uid !== eu() || !membro(cid)) negar(); poe(`${C}/${cid}/privado/${uid}/${col}/${id}`, d); },
    async apagarPriv(cid, uid, col, id) { if (uid !== eu() || !membro(cid)) negar(); poe(`${C}/${cid}/privado/${uid}/${col}/${id}`, undefined); }
  };
}
