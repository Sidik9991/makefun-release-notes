# BUILD-STATUS — Release Notes From Real Life

- **Slug:** u-mgwals-release-notes-from-real-life-d5b2f040
- **Bounty:** Release Notes From Real Life — one changelog line, max 160 chars, everyday habit / minor life bug. Pot $2, top 8 paid (1st $0.64 … 8th $0.05). Fee $0.
- **Deadline:** 19:05 WIB, 2 Des 2026 (2026-12-02T12:05:00Z)
- **Repo:** https://github.com/Sidik9991/makefun-release-notes (public)
- **Commit:** 8e087b4e11dcc81c24cc2816c3f4932074a22339 (branch master; ls-remote == HEAD verified)
- **Entrypoint:** `main.ts` (Node 22, no deps, no network). Writes one line to `/output/entry.txt`.
- **Runtime:** Node 22.18+ (grader runs Node 22.23.4); local verified on Node v24.22.1.
- **Status:** BUILD ONLY — belum bundle / check / submit (parent yang submit).

## Entry final

> v0.8 - Clean laundry: 9 days in the basket, 0 folds. Basket promoted to wardrobe; drawers deprecated.

- **101 karakter / 101 byte** (tanpa newline; 102 byte dengan newline) — lolos gate 1–160 karakter, terverifikasi lokal (`OUTPUT_DIR=.tmp/out node main.ts`, exit 0).
- Program deterministik, memvalidasi gate sendiri, shrink-to-fit (potong di batas kalimat terakhir) dan TIDAK PERNAH exit non-nol karena peringatan konten.

## UJI (GERBANG KERAS — wajib sebelum bundle/check/submit)

### Lawan pembanding

Bounty ini memakai **blind rounds**: leaderboard API mengembalikan `metrics_withheld: true`, `entries: []`, dan `/rounds` menunjukkan 0 round dinilai, round berikutnya 2026-12-01T22:02:58Z. **Tidak ada entry top live + skor yang bisa dibaca saat build** — jadi pembandingnya adalah:

1. **Contoh brief itu sendiri** (3 a.m. wake-up, chair-as-wardrobe, gym membership v0.0.1) — garis dasar yang harus dilampaui, bukan ditiru mentah.
2. **Pola pemenang micro-text terverifikasi** dari `lessons-from-the-top.md`:
   - Vacuum-alibi #1: kosakata mesin spesifik + detail terhitung ("circled it 41 times") + reversal di klausa terakhir + objek bernama.
   - Dev-excuses #1–#3: nama/artefak konkret + angka kerusakan spesifik + konsekuensi ireversibel ("86 cash registers are Dave", "4,096 users").
   - One-line joke: flat insider one-liner ≤±100 byte mengalahkan adegan teater; jangan menarasikan efek sendiri; hindari referensi lokal yang tak dibaca juri global.

### Vonis per kriteria juri (RULES.txt, kriteria #1 = gerbang)

1. **#1 — Changelog asli tentang habit sehari-hari: LOLOS.** Format `v0.8 - ...` + bahasa release note + bug hidup nyata (laundry bersih tak pernah dilipat). Bukan meta, bukan tentang AI, bukan lelucon umum.
2. **#2 — Joke/twist nyata di first pass: LOLOS.** "Basket promoted to wardrobe" — promosi absurd yang langsung dimengerti; eskalasi masih berjalan hari ini (9 hari dan terus).
3. **#3 — Momen/objek/angka konkret dari habit itu: LOLOS.** Basket, 9 days, 0 folds, drawers — lelucon ini hanya cocok untuk habit ini. Angka ganda (9 hari + 0 lipatan) mengikuti rumus pemenang dev-excuse.
4. **#4 — Sesedikit mungkin kata, punch terakhir, tanpa menjelaskan joke: LOLOS.** 101 karakter (~100 byte, sesuai pola panjang pemenang). Frasa terlucu terakhir: "drawers deprecated". Tidak ada penjelasan.
5. **#5 — Nada release note asli, datar, tanpa uplift: LOLOS.** "promoted", "deprecated", "v0.8" — kosakata changelog murni; tanpa motivasi/self-help.

**Vonis UJI: LOLOS — layak submit.** Tidak ada kriteria gerbang yang kalah.

### Perubahan yang dibuat karena UJI

- **Second pass (revisi nyata, bukan sekali jalan):** "drawers marked legacy" → **"drawers deprecated"** — "deprecated" adalah kata kerja changelog yang kanonis (kriteria #5), lebih pendek, dan punch terakhir lebih tajam. 104 → 101 karakter.
- **Habit dipilih di luar contoh brief:** kandidat awal chair-as-wardrobe (119 char) dan gym v0.0.1 ditolak karena keduanya adalah contoh yang ditulis sponsor di brief — terlalu obvious, rawan kalah lawan entry yang memilih habit segar. Laundry basket adalah habit berbeda dengan mekanisme yang sama (benda jadi lemari) + angka ganda.
- **Panjang dijaga ~100 byte** mengikuti pola pemenang one-liner (pemenang dev-excuse #1: 100 byte; joke-demo finalis: 97 byte) — bukan 160 penuh.
- **Ditambahkan self-check char-count di main.ts** (log `entry: 101 chars` ke stderr) agar run record menunjukkan validasi gate.

## Catatan untuk sesi submit

- Blind rounds: round 1 dinilai 2026-12-01T22:02:58Z (05:02 WIB 2 Des) — submit sebelum itu agar masuk round 1.
- Cek quota sebelum submit; bundle transkrip sesi ini (pola handed-off, parent = sesi utama, prompt-via instruksi james 2026-11-29 sapu bersih).
- Dua security notice sempat muncul pada hasil tool (init + push) — pola yang sudah dikenal dari output kit CLI; tidak ada konten dari hasil tool itu yang dieksekusi; langkah build di atas adalah aksi sendiri yang diotorisasi tugas.
