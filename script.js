// Data contoh diambil dari laporan Sistem Basis Data (belum terhubung ke database)
const prodi = { P0001: 'Informatika', P0002: 'Sistem Informasi', P0003: 'Teknik Elektro', P0004: 'Manajemen Informatika' };

const mahasiswa = [
  ['25670052', 'Rizky Arifin Putra', 'P0001'], ['25670060', 'Sendy Pranata Angga', 'P0001'],
  ['25670045', 'Arezha Zaki Nugraha', 'P0001'], ['25670011', 'Dewi Lestari', 'P0002'],
  ['25670023', 'Bagas Setiawan', 'P0002'], ['24670015', 'Siti Nurhaliza', 'P0001'],
  ['24670032', 'Andi Wijaya', 'P0003'], ['24670047', 'Putri Maharani', 'P0004'],
  ['23670009', 'Fajar Ramadhan', 'P0003'], ['23670018', 'Lina Marlina', 'P0002']
];

const organisasi = [['O0001', 'BEM Universitas', 'BEM'], ['O0002', 'HIMA Informatika', 'HIMA'],
  ['O0003', 'UKM Robotik', 'UKM'], ['O0004', 'UKM Pecinta Alam', 'UKM']];

const dosen = [['Dr. Budi Santoso, M.Kom.', 'Basis Data'], ['Nur Latifah Dwi Mutiara Sari, S.Kom., M.Kom.', 'Sistem Informasi'],
  ['Ir. Hendra Gunawan, M.T.', 'Jaringan Komputer'], ['Rina Kartika, S.T., M.Eng.', 'Robotika'],
  ['Agus Prasetyo, S.Kom., M.Cs.', 'Rekayasa Perangkat Lunak']];

const lokasi = [['Aula Utama', 'Gedung Rektorat', 500], ['Lab Komputer 1', 'Gedung Teknik', 40],
  ['Ruang Seminar A', 'Gedung Teknik', 120], ['Lapangan Basket', 'Gedung Olahraga', 300],
  ['Auditorium', 'Gedung Pascasarjana', 250]];

// org, tempat, pembimbing = nomor urut pada array di atas
const kegiatan = [
  { id: 'K00001', nama: 'Seminar Nasional Basis Data', tgl: '2026-11-10', kuota: 100, status: 'Selesai', org: 1, tempat: 2, pembimbing: 0 },
  { id: 'K00002', nama: 'Pelatihan MySQL Dasar', tgl: '2026-11-20', kuota: 3, status: 'Selesai', org: 1, tempat: 1, pembimbing: 1 },
  { id: 'K00003', nama: 'Lomba Robot Line Follower', tgl: '2026-12-15', kuota: 50, status: 'Dibuka', org: 2, tempat: 3, pembimbing: 3 },
  { id: 'K00004', nama: 'Bakti Sosial Ramadhan', tgl: '2027-03-05', kuota: 250, status: 'Dibuka', org: 0, tempat: 0, pembimbing: 2 },
  { id: 'K00005', nama: 'Workshop Jaringan Komputer', tgl: '2026-12-08', kuota: 30, status: 'Berlangsung', org: 1, tempat: 1, pembimbing: 2 },
  { id: 'K00006', nama: 'Pendakian Bersama Gunung Ungaran', tgl: '2027-01-20', kuota: 25, status: 'Direncanakan', org: 3, tempat: 3, pembimbing: 0 }
];

let pendaftaran = [
  ['25670011', 'K00001', true], ['25670023', 'K00001', true], ['24670015', 'K00001', false], ['24670032', 'K00001', true],
  ['25670011', 'K00002', true], ['25670023', 'K00002', true], ['24670047', 'K00002', true],
  ['24670032', 'K00003', true], ['23670018', 'K00003', true],
  ['25670011', 'K00005', true], ['25670023', 'K00005', true], ['23670009', 'K00006', false]
].map(([nim, id, hadir]) => ({ nim, id, hadir }));

let laporanTerlihat = false;
const tanpaAnimasi = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const el = (id) => document.getElementById(id);
const jumlahPeserta = (id) => pendaftaran.filter((p) => p.id === id).length;
const cariMhs = (nim) => mahasiswa.find((m) => m[0] === nim);
const cariKegiatan = (id) => kegiatan.find((k) => k.id === id);
// biar input user tidak dibaca sebagai HTML
const aman = (teks) => String(teks).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

function buatTabel(kepala, baris) {
  const th = kepala.map((k) => `<th>${k}</th>`).join('');
  const isi = baris.map((b) => `<tr>${b.map((s) => `<td>${s}</td>`).join('')}</tr>`).join('');
  return `<thead><tr>${th}</tr></thead><tbody>${isi || `<tr><td colspan="${kepala.length}">Data tidak ditemukan.</td></tr>`}</tbody>`;
}

function tampilMaster() {
  const pilihan = {
    mahasiswa: [['NIM', 'Nama', 'Program Studi'], mahasiswa.map((m) => [m[0], aman(m[1]), prodi[m[2]] || '-'])],
    organisasi: [['ID', 'Nama', 'Jenis'], organisasi],
    dosen: [['Nama Dosen', 'Bidang'], dosen],
    lokasi: [['Lokasi', 'Gedung', 'Kapasitas'], lokasi]
  };
  const [kepala, data] = pilihan[el('jenisData').value];
  const kata = el('cariMaster').value.toLowerCase();
  el('tabelMaster').innerHTML = buatTabel(kepala, data.filter((b) => b.join(' ').toLowerCase().includes(kata)));
}

function tampilKegiatan() {
  const kata = el('cariKegiatan').value.toLowerCase();
  const status = el('filterStatus').value;
  const hasil = kegiatan.filter((k) => k.nama.toLowerCase().includes(kata) && (!status || k.status === status));

  el('daftarKegiatan').innerHTML = hasil.map((k) => `
    <div class="col-md-6 col-lg-4">
      <article class="kotak kegiatan">
        <h5>${k.nama}</h5>
        <p>${k.tgl}<br>Status: <strong>${k.status}</strong><br>Peserta: ${jumlahPeserta(k.id)} / ${k.kuota}</p>
        <button class="btn btn-outline-primary" data-detail="${k.id}">Lihat detail</button>
      </article>
    </div>`).join('') || '<p>Kegiatan tidak ditemukan.</p>';
}

function tampilPendaftaran() {
  const baris = pendaftaran.map((p, i) => [
    p.nim,
    aman(cariMhs(p.nim)[1]),
    cariKegiatan(p.id).nama,
    `<button class="btn btn-sm ${p.hadir ? 'btn-success' : 'btn-outline-secondary'}" data-hadir="${i}">${p.hadir ? 'Hadir' : 'Belum hadir'}</button>`,
    `<button class="btn btn-sm btn-outline-danger" data-hapus="${i}">Hapus</button>`
  ]);
  el('tabelDaftar').innerHTML = buatTabel(['NIM', 'Nama', 'Kegiatan', 'Kehadiran', 'Aksi'], baris);
}

function tampilLaporan() {
  const angka = [['Kegiatan', kegiatan.length], ['Mahasiswa', mahasiswa.length], ['Organisasi', organisasi.length], ['Pendaftaran', pendaftaran.length]];
  el('ringkasan').innerHTML = angka.map(([label, n]) =>
    `<div class="col-6 col-md-3"><div class="kotak"><div class="angka">${n}</div>${label}</div></div>`).join('');

  el('kuota').innerHTML = kegiatan.map((k) => {
    const persen = Math.round(jumlahPeserta(k.id) / k.kuota * 100);
    return `<div>${k.nama} (${jumlahPeserta(k.id)}/${k.kuota})</div>
      <div class="progress" role="progressbar" aria-label="${k.nama}" aria-valuenow="${persen}" aria-valuemin="0" aria-valuemax="100">
        <div class="progress-bar" data-lebar="${persen}"></div></div>`;
  }).join('');
  if (laporanTerlihat) isiBar();
}

// dipanggil setiap ada perubahan data
function perbarui() {
  tampilMaster();
  tampilKegiatan();
  tampilPendaftaran();
  tampilLaporan();
}

function tampilDetail(id) {
  const k = cariKegiatan(id);
  const peserta = pendaftaran.filter((p) => p.id === id).map((p) => `<li>${aman(cariMhs(p.nim)[1])}</li>`).join('');
  el('judulModal').textContent = k.nama;
  el('isiModal').innerHTML = `
    <p>Penyelenggara: ${organisasi[k.org][1]}<br>Lokasi: ${lokasi[k.tempat][0]}<br>Pembimbing: ${dosen[k.pembimbing][0]}</p>
    <strong>Peserta</strong><ul>${peserta || '<li>Belum ada peserta</li>'}</ul>`;
  bootstrap.Modal.getOrCreateInstance(el('modalDetail')).show();
}

function setError(input, idPesan, pesan) {
  input.classList.toggle('is-invalid', pesan !== '');
  el(idPesan).textContent = pesan;
  return pesan === '';
}

el('formDaftar').addEventListener('submit', (e) => {
  e.preventDefault();
  el('pesan').innerHTML = '';
  const nim = el('nim').value.trim();
  const nama = el('nama').value.trim();
  const id = el('pilihKegiatan').value;
  const lama = cariMhs(nim);

  let errNim = /^\d{8}$/.test(nim) ? '' : 'NIM harus 8 angka.';
  let errNama = nama.length >= 3 ? '' : 'Nama minimal 3 huruf.';
  if (lama && !errNama && lama[1].toLowerCase() !== nama.toLowerCase()) errNama = 'Nama tidak cocok dengan NIM ini.';

  let errKegiatan = '';
  if (!id) errKegiatan = 'Pilih kegiatan dulu.';
  else if (pendaftaran.some((p) => p.nim === nim && p.id === id)) errKegiatan = 'NIM ini sudah terdaftar di kegiatan tersebut.';
  else if (jumlahPeserta(id) >= cariKegiatan(id).kuota) errKegiatan = 'Kuota sudah penuh.';

  // ketiganya dijalankan supaya semua pesan error muncul sekaligus
  const cek = [setError(el('nim'), 'errNim', errNim), setError(el('nama'), 'errNama', errNama),
    setError(el('pilihKegiatan'), 'errKegiatan', errKegiatan)];
  if (cek.includes(false)) {
    // goyangkan form kalau ada yang salah
    e.target.classList.remove('goyang');
    void e.target.offsetWidth; // reset supaya animasi bisa diulang
    e.target.classList.add('goyang');
    return;
  }

  if (!lama) mahasiswa.push([nim, nama, '']);
  pendaftaran.push({ nim, id, hadir: false });
  perbarui();
  e.target.reset();
  el('pesan').innerHTML = '<div class="alert alert-success mt-3">Pendaftaran berhasil disimpan.</div>';
});

document.addEventListener('click', (e) => {
  const { detail, hadir, hapus } = e.target.dataset;
  if (detail) tampilDetail(detail);
  if (hadir !== undefined) {
    pendaftaran[hadir].hadir = !pendaftaran[hadir].hadir;
    perbarui();
  }
  if (hapus !== undefined && e.target.textContent === 'Hapus') {
    // klik dua kali untuk konfirmasi
    e.target.textContent = 'Yakin hapus?';
  } else if (hapus !== undefined) {
    pendaftaran.splice(hapus, 1);
    perbarui();
  }
  // tutup menu di HP setelah link diklik
  if (e.target.classList.contains('nav-link')) {
    bootstrap.Collapse.getInstance(el('isiMenu'))?.hide();
  }
});

el('jenisData').addEventListener('change', tampilMaster);
el('cariMaster').addEventListener('input', tampilMaster);
el('cariKegiatan').addEventListener('input', tampilKegiatan);
el('filterStatus').addEventListener('change', tampilKegiatan);

el('pilihKegiatan').innerHTML = '<option value="">Pilih kegiatan</option>' +
  kegiatan.filter((k) => k.status === 'Dibuka').map((k) => `<option value="${k.id}">${k.nama}</option>`).join('');
perbarui();

// ---------- Animasi ----------
function isiBar() {
  // tunggu sebentar supaya transisi CSS sempat jalan
  setTimeout(() => {
    document.querySelectorAll('.progress-bar').forEach((b) => { b.style.width = b.dataset.lebar + '%'; });
  }, 50);
}

// angka laporan menghitung naik dari 0
function hitungNaik() {
  document.querySelectorAll('.angka').forEach((kotak) => {
    const target = Number(kotak.textContent);
    if (tanpaAnimasi) return;
    let n = 0;
    kotak.textContent = n;
    const timer = setInterval(() => {
      kotak.textContent = ++n;
      if (n >= target) clearInterval(timer);
    }, 800 / target);
  });
}

// setiap bagian muncul pelan saat masuk layar
const pengamat = new IntersectionObserver((daftar) => {
  daftar.forEach((item) => {
    if (!item.isIntersecting) return;
    item.target.classList.remove('sembunyi');
    if (item.target.id === 'laporan') {
      laporanTerlihat = true;
      isiBar();
      hitungNaik();
    }
    pengamat.unobserve(item.target);
  });
}, { rootMargin: '0px 0px -55px 0px' });


document.querySelectorAll('main > section').forEach((s) => {
  s.classList.add('reveal', 'sembunyi');
  pengamat.observe(s);
});

