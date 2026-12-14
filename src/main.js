import * as THREE from "three";
import "./style.css";

const $ = (s) => document.querySelector(s);
const pick = (a) => a[Math.floor(Math.random() * a.length)];
const NAME = { dito: "Dito", bram: "Pak Bram", sinta: "Sinta" };

const NAMA = ["Benerin tombol login", "Laporan buat besok pagi", "Deploy Jumat jam 5 sore", "Logo dibikin lebih berwarna", "Pindahin data dari Excel", "Cari kenapa \"di laptopku jalan\"", "Pasang dark mode (tapi tetap terang)", "Skripsi sepupu bos", "Bikin aplikasi kayak Gojek, seminggu", "Fix bug yang cuma muncul pas demo"];
const SNIP = ["git add .", "git commit -m \"fix\"", "npm run build", "npm test", "git push origin main", "docker compose up", "sudo rm -rf bug", "cat error.log", "chmod +x deploy.sh", "git stash", "npm install", "ls -la"];
const MARAH = ["Kok belum kelar?! Klien nunggu!", "Gaji bukan buat ditunda, Dit.", "Ini kan cuma 5 menit kerjaan.", "Saya nggak mau tahu alasannya."];
const BARU = ["Dit, ada tugas dadakan nih.", "Ini gampang kok, tinggal klik-klik.", "Sekalian ya, sambil jalan."];
const LEMAH = ["Kopi habis... jiwaku ikut habis.", "Mataku udah kayak layar loading."];

/* ---------------- 3D ---------------- */
const wrap = $("#scene");
const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
wrap.prepend(renderer.domElement);
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x1d2740);
scene.fog = new THREE.Fog(0x1d2740, 14, 30);
const cam = new THREE.PerspectiveCamera(45, 1, 0.1, 60);
scene.add(new THREE.HemisphereLight(0xcfd8ff, 0x2a3657, 1.2));
const sun = new THREE.DirectionalLight(0xfff1d0, 1.5);
sun.position.set(4, 8, 5);
scene.add(sun);

const lam = (c) => new THREE.MeshLambertMaterial({ color: c });
function box(w, h, d, c, x, y, z, parent = scene) {
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), lam(c));
  m.position.set(x, y, z);
  parent.add(m);
  return m;
}
box(18, 0.2, 12, 0x2f3d66, 0, -0.1, 0);
box(18, 6, 0.2, 0x3a4a78, 0, 2.9, -4);
box(2.2, 1.6, 0.1, 0xf6d55c, -5, 3.4, -3.85); // papan tulis kuning
box(5, 0.15, 1.8, 0x8a6a4a, 0, 1.2, 0);
box(4.8, 1.1, 1.6, 0x5b4733, 0, 0.6, 0);
box(0.15, 0.4, 0.15, 0x111827, 0, 1.45, -0.3);
box(1.1, 0.05, 0.4, 0x111827, 1.5, 1.3, 0.3);
const monitor = new THREE.Group();
monitor.position.set(0, 2.1, -0.3);
monitor.rotation.y = 0.35;
scene.add(monitor);
box(1.8, 1.1, 0.1, 0x111827, 0, 0, 0, monitor);
const screenMat = new THREE.MeshBasicMaterial({ color: 0x9bd1c0 });
const screen = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 0.9), screenMat);
screen.position.z = 0.06;
monitor.add(screen);
const cups = [];
for (let i = 0; i < 8; i++) {
  const c = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.1, 0.22, 10), lam(0xf4f1fa));
  c.position.set(-2.2 + i * 0.3, 1.38, 0.55);
  c.visible = false;
  scene.add(c);
  cups.push(c);
}

function arm(parent, x, y, c) {
  const g = new THREE.BoxGeometry(0.16, 0.8, 0.2);
  g.translate(0, -0.4, 0);
  const m = new THREE.Mesh(g, lam(c));
  m.position.set(x, y, 0);
  parent.add(m);
  return m;
}
function person(o) {
  const g = new THREE.Group();
  g.position.set(o.x, 0, o.z);
  g.rotation.y = o.ry;
  scene.add(g);
  box(0.8, 1, 0.5, o.shirt, 0, 1, 0, g);
  const head = new THREE.Group();
  head.position.set(0, 1.8, 0);
  g.add(head);
  box(0.6, 0.6, 0.6, o.skin, 0, 0, 0, head);
  box(0.66, 0.22, 0.66, o.hair, 0, 0.36, 0, head);
  box(0.1, 0.1, 0.05, 0x111827, -0.15, 0.05, 0.31, head);
  box(0.1, 0.1, 0.05, 0x111827, 0.15, 0.05, 0.31, head);
  if (o.glasses) { box(0.24, 0.2, 0.03, 0x111827, -0.15, 0.05, 0.3, head).material.wireframe = true; box(0.24, 0.2, 0.03, 0x111827, 0.15, 0.05, 0.3, head).material.wireframe = true; }
  if (o.mustache) box(0.32, 0.07, 0.05, 0x3b2a20, 0, -0.14, 0.31, head);
  if (o.tie) box(0.12, 0.55, 0.05, 0xe5484d, 0, 1.05, 0.27, g);
  const l = arm(g, -0.5, 1.45, o.shirt);
  const r = arm(g, 0.5, 1.45, o.shirt);
  return { g, head, l, r };
}
const dito = person({ x: 3.1, z: 0.2, ry: -1.2, skin: 0xe8b88a, hair: 0x2b2118, shirt: 0x8fb4ff, glasses: true });
box(0.9, 0.1, 0.9, 0x111827, 3.2, 0.55, 0.25);
const bram = person({ x: -5, z: 2.4, ry: 0.2, skin: 0xd9a577, hair: 0x7a7a86, shirt: 0xf4f1fa, mustache: true, tie: true });
const sinta = person({ x: -3.2, z: 0.3, ry: 1.2, skin: 0xeebf96, hair: 0x4a2e22, shirt: 0x9bd1c0 });

const bubs = { dito: $("#b-dito"), bram: $("#b-bram"), sinta: $("#b-sinta") };
const who = { dito, bram, sinta };
const tmp = new THREE.Vector3();
function placeBubbles() {
  const W = wrap.clientWidth, H = wrap.clientHeight;
  for (const k in bubs) {
    who[k].head.getWorldPosition(tmp);
    tmp.y += 0.5;
    tmp.project(cam);
    bubs[k].style.left = Math.min(W - 90, Math.max(90, (tmp.x * 0.5 + 0.5) * W)) + "px";
    bubs[k].style.top = (-tmp.y * 0.5 + 0.5) * H + "px";
  }
}
function resize() {
  const W = wrap.clientWidth, H = wrap.clientHeight;
  renderer.setSize(W, H, false);
  cam.aspect = W / H;
  cam.position.set(0, 4.2, cam.aspect < 1.2 ? 15 : 10);
  cam.lookAt(0, 1.6, 0);
  cam.updateProjectionMatrix();
}
new ResizeObserver(resize).observe(wrap);

/* ---------------- Terminal ---------------- */
const out = $("#out"), inp = $("#in");
function print(t, c = "l-sys") {
  const d = document.createElement("div");
  d.className = c;
  d.textContent = t;
  out.appendChild(d);
  out.scrollTop = out.scrollHeight;
}
function say(w, t) {
  const b = bubs[w];
  b.textContent = t;
  b.classList.add("on");
  clearTimeout(b._t);
  b._t = setTimeout(() => b.classList.remove("on"), 3200);
  print("[" + NAME[w] + "] " + t, "l-" + w);
}

/* ---------------- Game ---------------- */
let S;
function init() {
  S = { score: 0, waras: 100, kopi: 100, tasks: [], id: 0, spawn: 1.5, time: 0, done: 0, over: false, sinta: 0, cd: 0, active: null, snip: null, typing: 0, shake: 0, bramGo: 0, wave: 0, cups: 0 };
  out.textContent = "";
  cups.forEach((c) => (c.visible = false));
  dito.g.rotation.z = 0;
  print("NUGAS MULU v1.0. Kamu Dito, programmer. Ketik help buat daftar perintah.", "l-good");
  say("bram", "Dit, kerjaan hari ini banyak ya.");
}
function sorted() { return [...S.tasks].sort((a, b) => a.ttl - b.ttl); }
function startWork(t) {
  S.active = t.id;
  S.snip = pick(SNIP);
  print("Mengerjakan #" + t.id + " " + t.nama, "l-good");
  print("ketik > " + S.snip, "l-snip");
}
function addTask() {
  const need = 4 + Math.floor(Math.random() * 7) + Math.floor(S.time / 40);
  const ttl = need * 3 + 8;
  const t = { id: ++S.id, nama: pick(NAMA), need, prog: 0, ttl, max: ttl };
  S.tasks.push(t);
  print("[tugas #" + t.id + "] " + t.nama + " (" + need + " ketikan, " + Math.round(ttl) + " dtk)", "l-good");
  say("bram", pick(BARU));
  if (!S.active) startWork(t);
}
function finish(t) {
  S.score += t.need * 10 + Math.ceil(t.ttl) * 2;
  S.done++;
  S.waras = Math.min(100, S.waras + 6);
  S.tasks = S.tasks.filter((x) => x.id !== t.id);
  S.active = null;
  S.snip = null;
  print("Tugas #" + t.id + " beres. Gaji naik.", "l-good");
  say("dito", pick(["Commit, push, lupakan.", "Satu lagi beres."]));
  const n = sorted()[0];
  if (n) startWork(n);
}
function typed() {
  const t = S.tasks.find((x) => x.id === S.active);
  if (!t) return;
  if (S.kopi < 4) { print("Kopi habis. Ketik coffee.", "l-bad"); say("dito", pick(LEMAH)); return; }
  S.kopi -= 4;
  t.prog++;
  S.typing = 0.5;
  if (t.prog >= t.need) return finish(t);
  S.snip = pick(SNIP);
  print("[" + t.prog + "/" + t.need + "] ketik > " + S.snip, "l-snip");
}
function run(raw) {
  const v = raw.trim();
  if (!v) return;
  print("$ " + v, "l-echo");
  if (S.over) {
    if (v === "restart") init(); else print("Dito tumbang. Ketik restart buat mulai lagi.", "l-bad");
    return;
  }
  if (S.active && S.snip && v === S.snip) return typed();
  const [cmd, arg] = v.split(/\s+/);
  if (cmd === "help") {
    print("tasks          daftar tugas\nwork <id>      kerjain tugas tertentu\ncoffee         isi kopi (waras -2)\nsinta          minta bantuan Sinta (cooldown 20 dtk)\nstatus         cek kondisi\nclear          bersihin layar\n\nSaat mengerjakan tugas, ketik persis baris yang diminta.");
  } else if (cmd === "tasks") {
    if (!S.tasks.length) print("Belum ada tugas.");
    sorted().forEach((t) => print("#" + t.id + " " + t.nama + "  " + t.prog + "/" + t.need + "  sisa " + Math.ceil(t.ttl) + " dtk" + (t.id === S.active ? "  <- aktif" : "")));
  } else if (cmd === "work") {
    const t = S.tasks.find((x) => x.id === +arg);
    if (t) startWork(t); else print("Tugas nggak ketemu. Ketik tasks.", "l-bad");
  } else if (cmd === "coffee") {
    if (S.cd > 0) return print("Mesin kopi masih panas. Tunggu " + Math.ceil(S.cd) + " dtk.", "l-bad");
    S.cd = 4; S.kopi = Math.min(100, S.kopi + 35); S.waras -= 2;
    if (S.cups < 8) cups[S.cups++].visible = true;
    say("dito", "Glek glek. Lambung, maafkan aku.");
  } else if (cmd === "sinta") {
    const t = S.tasks.find((x) => x.id === S.active);
    if (S.sinta > 0) return print("Sinta lagi sibuk. Tunggu " + Math.ceil(S.sinta) + " dtk.", "l-bad");
    if (!t) return print("Nggak ada tugas aktif buat dibantu.", "l-bad");
    S.sinta = 20; S.wave = 1.6; t.prog += 4;
    say("sinta", pick(["Sini, aku bantuin satu bagian.", "Cek dulu log-nya, jangan panik."]));
    if (t.prog >= t.need) finish(t);
  } else if (cmd === "status") {
    print("Waras " + Math.round(S.waras) + " | Kopi " + Math.round(S.kopi) + " | Gaji " + S.score + " | Tugas selesai " + S.done);
  } else if (cmd === "clear") {
    out.textContent = "";
  } else if (S.active && S.snip) {
    print("Typo. Ketik persis: " + S.snip, "l-bad");
  } else {
    print("command not found: " + cmd + ". Ketik help.", "l-bad");
  }
}
function gameOver() {
  S.over = true;
  let best = 0;
  try { best = +localStorage.getItem("nugasBest") || 0; if (S.score > best) { best = S.score; localStorage.setItem("nugasBest", best); } } catch (e) {}
  print("GAME OVER. Dito tumbang di meja.", "l-bad");
  print("Tugas selesai: " + S.done + " | Gaji: " + S.score + " | Rekor: " + best, "l-good");
  say("bram", "Besok masuk seperti biasa ya.");
  print("Ketik restart buat main lagi.");
}
function update(dt) {
  S.time += dt; S.spawn -= dt;
  S.sinta = Math.max(0, S.sinta - dt); S.cd = Math.max(0, S.cd - dt);
  S.wave = Math.max(0, S.wave - dt); S.bramGo = Math.max(0, S.bramGo - dt);
  S.typing = Math.max(0, S.typing - dt); S.shake = Math.max(0, S.shake - dt);
  if (S.spawn <= 0 && S.tasks.length < 6) { addTask(); S.spawn = Math.max(3, 9 - S.time / 25); }
  S.tasks.forEach((t) => (t.ttl -= dt));
  const late = S.tasks.filter((t) => t.ttl <= 0);
  if (late.length) {
    S.tasks = S.tasks.filter((t) => t.ttl > 0);
    S.waras -= 15 * late.length; S.shake = 0.6; S.bramGo = 4;
    late.forEach((t) => print("Tugas #" + t.id + " telat!", "l-bad"));
    say("bram", pick(MARAH));
    if (late.some((t) => t.id === S.active)) {
      S.active = null; S.snip = null;
      const n = sorted()[0];
      if (n) startWork(n);
    }
  }
  if (S.waras <= 0) gameOver();
}

/* ---------------- HUD + loop ---------------- */
let hudT = 0;
function hud() {
  $("#bw").style.width = Math.max(0, S.waras) + "%";
  $("#bk").style.width = Math.max(0, S.kopi) + "%";
  $("#skor").textContent = S.score;
  $("#tl").textContent = S.tasks.length ? sorted().map((t) => (t.id === S.active ? ">" : " ") + "#" + t.id + " " + t.prog + "/" + t.need + " " + Math.ceil(t.ttl) + "s").join("\n") : "tugas kosong";
}
const clock = new THREE.Clock();
function animate() {
  requestAnimationFrame(animate);
  const dt = Math.min(clock.getDelta(), 0.1), t = clock.elapsedTime;
  if (!S.over) update(dt);
  const w = Math.max(0, S.waras) / 100;
  dito.head.rotation.x = (1 - w) * 0.5 + (S.over ? 0.6 : 0);
  const k = S.typing > 0 ? -1 : -0.2;
  dito.l.rotation.x = k + (S.typing > 0 ? Math.sin(t * 40) * 0.4 : 0);
  dito.r.rotation.x = k + (S.typing > 0 ? Math.cos(t * 40) * 0.4 : 0);
  dito.g.rotation.z += ((S.over ? 1.3 : 0) - dito.g.rotation.z) * 0.08;
  const goalX = S.bramGo > 0 ? 1 : -5, goalZ = S.bramGo > 0 ? 1.9 : 2.4;
  bram.g.position.x += (goalX - bram.g.position.x) * 0.04;
  bram.g.position.z += (goalZ - bram.g.position.z) * 0.04;
  bram.g.rotation.y = S.bramGo > 0 ? 1.0 : 0.2;
  bram.g.position.y = S.bramGo > 0 ? Math.abs(Math.sin(t * 9)) * 0.08 : 0;
  sinta.r.rotation.z = S.wave > 0 ? Math.PI + Math.sin(t * 12) * 0.4 : 0;
  screenMat.color.set(S.waras > 60 ? 0x9bd1c0 : S.waras > 30 ? 0xf6d55c : (Math.sin(t * 14) > 0 ? 0xe5484d : 0x7a2326));
  cam.position.x = S.shake > 0 ? Math.sin(t * 70) * 0.2 : 0;
  hudT += dt;
  if (hudT > 0.2) { hudT = 0; hud(); }
  placeBubbles();
  renderer.render(scene, cam);
}

inp.addEventListener("keydown", (e) => {
  if (e.key === "Enter") { run(inp.value); inp.value = ""; }
});
$(".line").addEventListener("click", () => inp.focus());
resize();
init();
inp.focus();
animate();
