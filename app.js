/* ===== DATA: edit di sini, tampilan ter-update otomatis ===== */
  const nilai = [
    { nama: "Berbasis industri",     warna: "var(--teal)",   isi: "Kurikulum fokus pada kebutuhan dunia industri, dengan pengalaman bekerja langsung." },
    { nama: "Keterampilan praktis",  warna: "var(--orange)", isi: "Praktik di laboratorium dan workshop dengan peralatan modern, tidak hanya teori." },
    { nama: "Karakter dan soft skills", warna: "var(--lime)", isi: "Integritas, etika kerja, dan komunikasi dilatih lewat program karakter dalam kurikulum." },
    { nama: "Siap berwirausaha",     warna: "var(--navy)",   isi: "Siswa didorong berpikir kreatif dan inovatif untuk membuka usaha sendiri setelah lulus." },
    { nama: "Lingkungan nyaman",     warna: "var(--teal)",   isi: "Fasilitas ramah dan mendukung kreativitas untuk berbagai kebutuhan siswa." }
  ];
  // Visi: penjabaran dari "Sebuah kantor pembelajaran di taman kehidupan"
  const visi = [
    "Institusi pendidikan kejuruan sekaligus kantor institusi bisnis.",
    "Sebuah kantor dalam arti yang sesungguhnya dan seutuhnya.",
    "Belajar manajemen perkantoran langsung di dalam bisnis jasa manajemen perkantoran (virtual office).",
    "Kecakapan vokasional adalah bagian tak terpisahkan dari kecakapan hidup.",
    "Pembelajaran terus tumbuh, berkembang, dan berdialog dengan perubahan."
  ];
  const misi = [
    "Menghasilkan profesional manajemen perkantoran berkualifikasi mahir dengan pengalaman kerja tiga tahun, siap berkembang dan menggapai sukses.",
    "Mengatasi masalah ketenagakerjaan: 95% lulusan menciptakan lapangan kerja minimal untuk diri sendiri (self-employee) atau terserap di dunia kerja (employee), paling lambat pada lulusan angkatan ke-6.",
    "Meningkatkan kualitas SDM Indonesia lewat indeks kecakapan hidup (Life Skill Index) lulusan minimal 0,75 dari 1,00, paling lambat pada lulusan angkatan ke-8."
  ];
  // 4 jurusan (fokus diambil dari halaman Informasi Kompetensi Keahlian)
  const jurusan = [
    { singkat: "TKJ",  nama: "Teknik Komputer & Jaringan",              warna: "var(--teal)",   fokus: "Infrastruktur jaringan, server, fiber optik, dan keamanan siber." },
    { singkat: "DKV",  nama: "Desain Komunikasi Visual",                warna: "var(--orange)", fokus: "Desain grafis, branding, fotografi, videografi, dan UI/UX." },
    { singkat: "MPLB", nama: "Manajemen Perkantoran & Layanan Bisnis",  warna: "var(--lime)",   fokus: "Administrasi digital, kearsipan, public relations, dan layanan bisnis." },
    { singkat: "AKL",  nama: "Akuntansi & Keuangan Lembaga",            warna: "var(--navy)",   fokus: "Pembukuan keuangan, perpajakan, audit, dan akuntansi komputer." }
  ];
  const projects = [
    { nama: "Project Penggunaan Ruangan", ikon: "\ud83c\udfeb", deskripsi: "Panduan memakai ruang arsip, kantin, dan kamar mandi.", status: "Finished", progres: 100, tab: "Penggunaan Ruangan" },
    { nama: "Project Informasi Kompetensi Keahlian", ikon: "\ud83c\udf93", deskripsi: "Profil 4 jurusan (TKJ, DKV, MPLB, AKL): kurikulum, alat praktik, sertifikasi, galeri foto, dan perbandingan.", status: "Finished", progres: 100, tab: "Informasi Kompetensi Keahlian" },
    { nama: "Project Tanaman", ikon: "\ud83c\udf31", deskripsi: "Poster edukasi tentang tanaman: mengenal jenis tanaman, manfaatnya, dan cara merawatnya.", status: "Finished", progres: 100, tab: "Tanaman" },
    { nama: "Project Tugas SE, JE & Trainee", ikon: "\ud83d\udcc4", deskripsi: "Hasil tugas SE, JE 1 & JE 2, serta Trainee & AE, lengkap dengan pratinjau file.", status: "Finished", progres: 100, tab: "Tugas SE, JE & Trainee" },
    { nama: "Project Portal Alumni Terpadu", ikon: "\ud83e\udd1d", deskripsi: "Pengembangan fitur baru untuk pelacakan alumni dan lowongan kerja.", status: "Berjalan", progres: 70 }
  ];
  // tab yang punya halaman sendiri: kalau dipencet langsung pindah halaman
  const halamanTab = { "Penggunaan Ruangan": "ruangan.html", "Informasi Kompetensi Keahlian": "kompetensi.html", "Tanaman": "tanaman.html", "Tugas SE, JE & Trainee": "tugas.html" };
  /* Tiap anggota: kartu = gambar ID card (folder kartu/), idcard = link dari QR di kartunya (boleh dikosongkan). */
  const divisi = [
    { nama: "Leadership", anggota: [
      { nama: "Fikri Hidayat", jabatan: "Leader & Agency Director", foto: "foto/fikri-hidayat.jpg", kartu: "kartu/fikri-hidayat.jpg" } ]},
    { nama: "Core Management", anggota: [
      { nama: "Safira Aulia Putri", jabatan: "Project Manager", foto: "foto/safira-aulia-putri.jpg", kartu: "kartu/safira-aulia-putri.jpg", idcard: "https://q.me-qr.com/66brww0w" },
      { nama: "Revia Syaharani Jameela", jabatan: "Secretary & Admin", foto: "foto/revia-syaharani-jameela.jpg", kartu: "kartu/revia-syaharani-jameela.jpg", idcard: "https://get-qr.com/KUha_N" },
      { nama: "Salamah Nurma Azizah", jabatan: "Finance & Logistic Officer", foto: "foto/salamah-nurma-azizah.jpg", kartu: "kartu/salamah-nurma-azizah.jpg", idcard: "https://q.me-qr.com/ley4plk9" } ]},
    { nama: "Creative & Content Production", anggota: [
      { nama: "Aqso Al-Hafish Abdullah", jabatan: "Creative Director / Head of Product", foto: "foto/aqso-al-hafish-abdullah.jpg", kartu: "kartu/aqso-al-hafish-abdullah.jpg", idcard: "https://q.me-qr.com/lpqftn0x" },
      { nama: "Dienkayla Bilbina", jabatan: "Scriptwriter & Concept Creator", foto: "foto/dienkayla-bilbina.jpg", kartu: "kartu/dienkayla-bilbina.jpg", idcard: "https://q.me-qr.com/a0lsiuz8" },
      { nama: "Rafa Alfaraby Ramadhan", jabatan: "Scriptwriter & Concept Creator", foto: "foto/rafa-alfaraby-ramadhan.jpg", kartu: "kartu/rafa-alfaraby-ramadhan.jpg", idcard: "https://rafaalfaraby10-web.github.io/idcardname/" },
      { nama: "Raffasya Ikbar Malik", jabatan: "Video Editor", foto: "foto/raffasya-ikbar-malik.jpg", kartu: "kartu/raffasya-ikbar-malik.jpg", idcard: "https://canva.link/xtt6uuwqdos0yqh" },
      { nama: "Alya Syafira", jabatan: "Video Editor", foto: "foto/alya-syafira.jpg", kartu: "kartu/alya-syafira.jpg", idcard: "https://q.me-qr.com/we6g997n" },
      { nama: "Kirana Arkhana Firdausi", jabatan: "Video Editor", foto: "foto/kirana-arkhana-firdausi.jpg", kartu: "kartu/kirana-arkhana-firdausi.jpg", idcard: "https://q.me-qr.com/682ka2ml" } ]},
    { nama: "Graphic Design & Branding", anggota: [
      { nama: "Rayhan Praditya", jabatan: "Art Director / Lead Designer", foto: "foto/rayhan-praditya.jpg", kartu: "kartu/rayhan-praditya.jpg", idcard: "https://q.me-qr.com/7q065y4e" },
      { nama: "Tegar Arya Hutama", jabatan: "Social Media Graphic Designer", foto: "foto/tegar-arya-hutama.jpg", kartu: "kartu/tegar-arya-hutama.jpg", idcard: "https://q.me-qr.com/kvfg9b2o" },
      { nama: "Dina Raisyah Putri", jabatan: "Print & Merchandise Designer", foto: "foto/dina-raisyah-putri.jpg", kartu: "kartu/dina-raisyah-putri.jpg", idcard: "https://q.me-qr.com/qax6cai2" } ]},
    { nama: "Social Media & Digital Market", anggota: [
      { nama: "Zaskia Aulia Maharani", jabatan: "Social Media Manager", foto: "foto/zaskia-aulia-maharani.jpg", kartu: "kartu/zaskia-aulia-maharani.jpg" },
      { nama: "Syahla Maulida", jabatan: "Community & Admin Specialist", foto: "foto/syahla-maulida.jpg", kartu: "kartu/syahla-maulida.jpg", idcard: "https://q.me-qr.com/b6nqpwm8" },
      { nama: "Qinandia Waqoatin Zaniah", jabatan: "Copywriter & Caption Specialist", foto: "foto/qinandia-waqoatin-zaniah.jpg", kartu: "kartu/qinandia-waqoatin-zaniah.jpg", idcard: "https://q.me-qr.com/mxghe922" } ]},
    { nama: "Public Relations & Event", anggota: [
      { nama: "Karina Ramadhani", jabatan: "Head of PR & Event", foto: "foto/karina-ramadhani.jpg", kartu: "kartu/karina-ramadhani.jpg", idcard: "https://q.me-qr.com/kwlh8grz" },
      { nama: "Lady Khalia Nadiva", jabatan: "School Ambassador / Talent", foto: "foto/lady-khalia-nadiva.jpg", kartu: "kartu/lady-khalia-nadiva.jpg", idcard: "https://q.me-qr.com/r95s5mx3" },
      { nama: "Devita Farah Al Amira", jabatan: "School Ambassador / Talent", foto: "foto/devita-farah-al-amira.jpg", kartu: "kartu/devita-farah-al-amira.jpg", idcard: "https://q.me-qr.com/9e00x9vc" },
      { nama: "Steven Carlos Muarota Mendrofa", jabatan: "School Ambassador / Talent", foto: "foto/steven-carlos-muarota-mendrofa.jpg", kartu: "kartu/steven-carlos-muarota-mendrofa.jpg", idcard: "https://q.me-qr.com/hm993yx9" },
      { nama: "Tri Agustin Ramadhani", jabatan: "Event & Roadshow Crew", foto: "foto/tri-agustin-ramadhani.jpg", kartu: "kartu/tri-agustin-ramadhani.jpg", idcard: "https://q.me-qr.com/k4dlrsxy" },
      { nama: "Joy Jelita. RM", jabatan: "Event & Roadshow Crew", foto: "foto/joy-jelita-rm.jpg", kartu: "kartu/joy-jelita-rm.jpg", idcard: "https://q.me-qr.com/u2xckf64" },
      { nama: "Muhammad Rasya Surya Putra", jabatan: "Event & Roadshow Crew", foto: "foto/muhammad-rasya-surya-putra.jpg", kartu: "kartu/muhammad-rasya-surya-putra.jpg", idcard: "https://q.me-qr.com/e1c2lx8p" } ]},
    { nama: "Technology Operations", anggota: [
      { nama: "Muhammad Idhal Rolandsyah", jabatan: "IT Coordinator", foto: "foto/muhammad-idhal-rolandsyah.jpg", kartu: "kartu/muhammad-idhal-rolandsyah.jpg", idcard: "https://q.me-qr.com/w4ix3zav" },
      { nama: "Khoirul Pazar", jabatan: "Network Specialist", foto: "foto/khoirul-pazar.jpg", kartu: "kartu/khoirul-pazar.jpg", idcard: "https://q.me-qr.com/ehq1qq0d" },
      { nama: "Azizun Nurhakim", jabatan: "IT Support / Specialist", foto: "foto/azizun-nurhakim.jpg", kartu: "kartu/azizun-nurhakim.jpg", idcard: "https://q.me-qr.com/o2erp9u2" } ]},
    { nama: "Pramukantor", anggota: [
      { nama: "Daffa Chairul Anwar", jabatan: "Pramukantor", foto: "foto/daffa-chairul-anwar.jpg", kartu: "kartu/daffa-chairul-anwar.jpg", idcard: "https://q.me-qr.com/cmapavhw" },
      { nama: "Dafa Almer Dzaky", jabatan: "Pramukantor", foto: "foto/dafa-almer-dzaky.jpg", kartu: "kartu/dafa-almer-dzaky.jpg", idcard: "https://q.me-qr.com/h205b789" } ]}
  ];

  /* ID card gaya portofolio: semua anggota diarahkan ke idcard.html?id=<nama-file-foto>.
     Anggota yang sudah punya halaman sendiri (rafaalfaraby10-web) dibiarkan. */
  divisi.forEach(d => d.anggota.forEach(m => {
    if (m.idcard && m.idcard.includes("rafaalfaraby10-web")) return;
    m.idcard = "idcard.html?id=" + m.foto.replace(/^foto\//, "").replace(/\.jpg$/, "");
  }));


  /* ===== FUNGSI BANTU ===== */
  // textContent dipakai (bukan innerHTML) supaya data aman dari injeksi HTML
  function el(tag, className, text) {
    const e = document.createElement(tag);
    if (className) e.className = className;
    if (text) e.textContent = text;
    return e;
  }
  // Satu fungsi tab dipakai berulang untuk Project dan Struktur (prinsip DRY)
  function buatTabs(wadah, pilihan, saatPilih) {
    pilihan.forEach(p => {
      const b = el("button", "", p);
      b.type = "button";
      b.addEventListener("click", () => {
        wadah.querySelectorAll("button").forEach(x => x.classList.toggle("aktif", x === b));
        saatPilih(p);
      });
      wadah.append(b);
    });
    wadah.firstChild.classList.add("aktif");
  }

  const $ = id => document.getElementById(id);

  /* ===== LAYOUT: header dan footer ditulis SEKALI di sini, dipakai semua halaman ===== */
  const halaman = document.body.dataset.halaman;
  const daftarMenu = [
    ["index.html", "Beranda", "beranda"],
    ["project.html", "Project", "project"],
    ["drive.html", "Drive", "drive"]
  ];
  const svg = d => `<svg class="ikon-menu" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
  const ikonMenu = {
    beranda: svg('<path d="M3 11.5 12 4l9 7.5"/><path d="M5.5 10v9.5h13V10"/><path d="M10 19.5v-5h4v5"/>'),
    project: svg('<path d="M3 7a2 2 0 0 1 2-2h4l2 2.5h8a2 2 0 0 1 2 2V18a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>'),
    drive: svg('<path d="M7 18a4.5 4.5 0 0 1-.6-8.96A6 6 0 0 1 18 9.5a4 4 0 0 1-.5 8.5z"/>')
  };
  const linkNav = daftarMenu.map(([url, teks, kode]) =>
    `<li><a href="${url}" title="${teks}"${kode === halaman ? ' class="aktif" aria-current="page"' : ""}>${ikonMenu[kode] || ""}<span class="teks">${teks}</span></a></li>`).join("");
  const linkFooter = daftarMenu.map(([url, teks]) => `<a href="${url}">${teks}</a>`).join("");

  document.body.insertAdjacentHTML("afterbegin", `
    <header class="topbar">
      <a class="brand" href="index.html"><img src="logo.png" alt="Logo PruMedia"></a>
      <button class="burger" id="burger" type="button" aria-expanded="false" aria-controls="sidebar">Menu</button>
    </header>
    <div class="scrim" id="scrim"></div>
    <aside class="sidebar" id="sidebar" aria-label="Navigasi utama">
      <div class="sb-bar"><button type="button" id="sbToggle" class="sb-toggle" aria-expanded="true" aria-controls="sidebar" aria-label="Tutup sidebar" title="Tutup sidebar"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 6l-6 6 6 6"/></svg></button></div>
      <a class="sb-brand" href="index.html" aria-label="PruMedia, SMK Prudent School KG PCC 08 - ke Beranda"><img class="sb-full" src="logo.png" alt=""><img class="sb-mark" src="img/logo-mark.png" alt=""><b>SMK Prudent School</b><small>KG PCC 08</small></a>
      <nav aria-label="Menu"><ul id="menu">${linkNav}</ul></nav>
      <div class="aksi" role="group" aria-label="Ukuran teks">
        <button type="button" id="kecil" aria-label="Perkecil teks">A-</button>
        <button type="button" id="besar" aria-label="Perbesar teks">A+</button>
      </div>
    </aside>`);
  const linkJurusan = jurusan.map(j => `<a href="kompetensi.html">${j.singkat} - ${j.nama}</a>`).join("");
  document.body.insertAdjacentHTML("beforeend", `
    <footer><div class="wrap">
      <div class="foot">
        <div>
          <h3>Hubungi kami</h3>
          <p class="judul-foot">Belajar di kantor yang nyata</p>
          <p style="margin-top:10px">Kenali SMK Prudent School lebih dekat lewat project dan dokumen tim.</p>
        </div>
        <div><h3>Menu</h3>${linkFooter}</div>
        <div><h3>Jurusan</h3>${linkJurusan}</div>
        <div><h3>Kontak</h3><p>SMK Prudent School<br>Jl. Tugu Karya I No.1A, Poris Plawad Utara, Cipondoh, Kota Tangerang, Banten 15141</p><a href="#">Instagram (isi link)</a><a href="#">TikTok (isi link)</a><a href="#">YouTube (isi link)</a></div>
      </div>
      <div class="copy">
        <p><b>PruMedia &bull; PrudentMedia</b> &mdash; Pusat Informasi Kompetensi Keahlian</p>
        <p>Jl. Tugu Karya I No. 1A / Jl. KH Hasyim Ashari Gg. Tugu Karya 1A No. 256, Poris Plawad Utara, Kec. Cipondoh, Kota Tangerang, Banten 15141 | Email: kgpcc08@gmail.com</p>
        <p>&copy; 2026 PruMedia, Hak Cipta Dilindungi.</p>
      </div>
    </div></footer>`);

  /* ===== RENDER: tiap blok hanya jalan kalau elemennya ada di halaman itu ===== */
  const totalAnggota = divisi.reduce((n, d) => n + d.anggota.length, 0);

  if ($("stats")) {
    [["1994", "Yayasan berdiri"], ["2009", "Menjadi SMK Prudent School"], [jurusan.length, "Jurusan"], ["Tangerang", "Lokasi"]].forEach(([angka, label]) => {
      const kotak = el("div");
      kotak.append(el("b", "", String(angka)), el("span", "", label));
      $("stats").append(kotak);
    });
  }

  if ($("profilStats")) {
    [[totalAnggota, "Anggota"], [divisi.length, "Divisi"], [projects.filter(p => p.status === "Finished").length, "Project selesai"]].forEach(([angka, label]) => {
      const kotak = el("div");
      kotak.append(el("b", "", String(angka)), el("span", "", label));
      $("profilStats").append(kotak);
    });
  }
  if ($("divisiList")) {
    divisi.forEach(d => {
      const kartu = el("a", "kartu-divisi");
      kartu.href = "index.html#struktur";
      const peran = [...new Set(d.anggota.map(m => m.jabatan))].join(" \u00b7 ");
      kartu.append(el("h4", "", d.nama), el("span", "jml", d.anggota.length + " anggota"), el("p", "", peran));
      $("divisiList").append(kartu);
    });
  }

  if ($("nilaiList")) {
    nilai.forEach(n => {
      const kotak = el("div");
      kotak.style.setProperty("--c", n.warna);
      kotak.append(el("h3", "", n.nama), el("p", "", n.isi));
      $("nilaiList").append(kotak);
    });
  }
  if ($("misiList")) misi.forEach(m => $("misiList").append(el("li", "", m)));
  if ($("visiList")) visi.forEach(v => $("visiList").append(el("li", "", v)));

  if ($("jurusanList")) {
    jurusan.forEach(j => {
      const kartu = el("a", "kartu-jurusan");
      kartu.href = "kompetensi.html";
      kartu.style.setProperty("--c", j.warna);
      const ikon = el("div", "ikon", j.singkat);
      if (j.warna.includes("lime")) ikon.style.color = "var(--navy)";
      kartu.append(ikon, el("h3", "", j.nama), el("p", "", j.fokus));
      $("jurusanList").append(kartu);
    });
  }

  if ($("projectList")) {
    // link lama project.html#kantin dst dialihkan ke halaman ruangan
    if (["penggunaan-ruangan", "arsip", "kantin", "kamar-mandi"].includes(location.hash.slice(1))) {
      location.replace("ruangan.html" + location.hash);
    }
    const wadahProject = $("projectList"), tab = $("tabProject");

    const tampilkanProject = pilih => {
      wadahProject.replaceChildren();
      projects.filter(p => pilih === "Semua" || p.status === pilih).forEach(p => {
        const card = el("article", "project kartu-project");
        const selesai = p.status === "Finished";
        const pil = el("span", "status " + (selesai ? "selesai" : "jalan"), selesai ? "Status: Selesai " + p.progres + "%" : "Status: Sedang Berjalan (" + p.progres + "%)");
        card.append(el("div", "ikon-project", p.ikon || ""), el("h3", "", p.nama), el("p", "", p.deskripsi), pil);
        if (!selesai) {
          const bar = el("div", "bar"), isi = el("i");
          isi.style.width = p.progres + "%";
          bar.append(isi); card.append(bar);
        }
        const tujuan = halamanTab[p.tab];
        const tombol = el("button", "btn-detail", (selesai ? "Lihat Detail" : "Lihat Progress") + " \u2192");
        tombol.type = "button";
        tombol.addEventListener("click", () => { if (tujuan) location.href = tujuan; });
        card.append(tombol);
        if (tujuan) {
          card.style.cursor = "pointer"; card.tabIndex = 0;
          card.addEventListener("click", e => { if (e.target !== tombol) location.href = tujuan; });
          card.addEventListener("keydown", e => { if (e.key === "Enter") location.href = tujuan; });
        }
        wadahProject.append(card);
      });
      const statBox = $("projStats");
      if (statBox) {
        statBox.replaceChildren();
        [["Total Project:", projects.length], ["Finished:", projects.filter(p => p.status === "Finished").length]].forEach(([l, n]) => {
          const k = el("div"); k.append(el("span", "", l), el("b", "", String(n))); statBox.append(k);
        });
      }
    };
    buatTabs(tab, ["Semua", ...Object.keys(halamanTab), "Finished"], pilih => {
      if (halamanTab[pilih]) location.href = halamanTab[pilih];
      else tampilkanProject(pilih);
    });
    tampilkanProject("Semua");
    // tombol Back dari halaman lain: kembalikan tab ke "Semua"
    window.addEventListener("pageshow", e => { if (e.persisted) location.reload(); });
  }

  // Halaman Penggunaan Ruangan: #arsip, #kantin, #kamar-mandi menentukan bagian yang tampil
  if ($("ruangan")) {
    const bagian = ["penggunaan-ruangan", "arsip", "kantin", "kamar-mandi"];
    const tampilBagian = () => {
      const id = bagian.includes(location.hash.slice(1)) ? location.hash.slice(1) : "penggunaan-ruangan";
      $("ruangan").querySelectorAll(".page").forEach(p => p.classList.toggle("tampil", p.id === id));
      window.scrollTo({ top: 0, behavior: "instant" });
    };
    window.addEventListener("hashchange", tampilBagian);
    tampilBagian();
  }

  if ($("memberList")) {
    const wadahMember = $("memberList");
    const modeKartu = wadahMember.dataset.gaya === "kartu"; // beranda: tampil sebagai ID card; halaman Struktur: foto bulat
    // satu kotak pratinjau dipakai bersama: muncul berisi ID card asli saat mouse di atas foto muka
    const pratinjau = el("div", "pratinjau");
    const gambarPratinjau = el("img");
    pratinjau.append(gambarPratinjau);
    document.body.append(pratinjau);
    let aktif = null;
    const tampilPratinjau = (tile, m) => {
      gambarPratinjau.src = m.kartu;
      gambarPratinjau.alt = "ID card " + m.nama + " - " + m.jabatan;
      pratinjau.classList.add("tampil");
      aktif = tile;
      const r = tile.getBoundingClientRect(), w = pratinjau.offsetWidth, h = pratinjau.offsetHeight;
      let x = r.right + 12;
      if (x + w > window.innerWidth - 8) x = Math.max(8, r.left - w - 12);   // tidak muat di kanan: pindah ke kiri
      if (x + w > window.innerWidth - 8) x = Math.max(8, (window.innerWidth - w) / 2); // layar sempit: di tengah
      const y = Math.min(Math.max(8, r.top + r.height / 2 - h / 2), window.innerHeight - h - 8);
      pratinjau.style.left = x + "px";
      pratinjau.style.top = y + "px";
    };
    const tutupPratinjau = () => { pratinjau.classList.remove("tampil"); aktif = null; };
    window.addEventListener("scroll", tutupPratinjau, { passive: true });

    divisi.forEach(d => {
      const box = el("div", "division");
      const judul = el("h3", "", d.nama);
      judul.append(el("span", "", d.anggota.length + " orang"));
      const wadah = el("div", "foto-grid");
      d.anggota.forEach(m => {
        // kalau anggota punya  idcard: "link dari QR"  maka kliknya langsung mengarah ke link itu
        const tile = el(m.idcard ? "a" : "div", "foto-muka");
        if (m.idcard) {
          tile.href = m.idcard;
          tile.target = "_blank";
          tile.rel = "noopener";
        }
        tile.tabIndex = 0;
        tile.setAttribute("aria-label", "ID card " + m.nama + ", " + m.jabatan);
        const foto = el("img");
        foto.src = modeKartu ? m.kartu : m.foto;
        foto.alt = modeKartu ? "ID card " + m.nama + " - " + m.jabatan : m.nama;
        foto.loading = "lazy";
        tile.append(foto);
        tile.addEventListener("mouseenter", () => tampilPratinjau(tile, m));
        tile.addEventListener("mouseleave", tutupPratinjau);
        tile.addEventListener("focus", () => tampilPratinjau(tile, m));
        tile.addEventListener("blur", tutupPratinjau);
        // layar sentuh: ketuk pertama menampilkan ID card, ketuk kedua membuka link
        tile.addEventListener("click", e => {
          if (window.matchMedia("(hover: none)").matches && aktif !== tile) {
            e.preventDefault();
            tampilPratinjau(tile, m);
          }
        });
        wadah.append(tile);
      });
      box.append(judul, wadah);
      wadahMember.append(box);
    });
  }

  /* ===== NAVBAR: hamburger dan ukuran teks (ukuran diingat antar halaman) ===== */
  const sbToggle = $("sbToggle");
  const aturSidebar = tutup => {
    document.body.classList.toggle("sb-tutup", tutup);
    sbToggle.setAttribute("aria-expanded", String(!tutup));
    const label = tutup ? "Buka sidebar" : "Tutup sidebar";
    sbToggle.setAttribute("aria-label", label); sbToggle.title = label;
    try { localStorage.setItem("sbTutup", tutup ? "1" : "0"); } catch (e) {}
  };
  let sbAwal = false;
  try { sbAwal = localStorage.getItem("sbTutup") === "1"; } catch (e) {}
  aturSidebar(sbAwal);
  sbToggle.addEventListener("click", () => aturSidebar(!document.body.classList.contains("sb-tutup")));

  const burger = $("burger"), sidebar = $("sidebar"), scrim = $("scrim");
  const tutupSidebar = () => {
    sidebar.classList.remove("buka"); scrim.classList.remove("tampil"); burger.setAttribute("aria-expanded", "false");
  };
  burger.addEventListener("click", () => {
    const buka = sidebar.classList.toggle("buka");
    scrim.classList.toggle("tampil", buka);
    burger.setAttribute("aria-expanded", String(buka));
  });
  scrim.addEventListener("click", tutupSidebar);
  sidebar.querySelectorAll("a").forEach(l => l.addEventListener("click", tutupSidebar));
  document.addEventListener("keydown", e => { if (e.key === "Escape") tutupSidebar(); });

  let skala = 100;
  try { skala = Number(localStorage.getItem("skala")) || 100; } catch (e) {}
  function terapkanTeks() {
    document.documentElement.style.fontSize = skala + "%";
    try { localStorage.setItem("skala", skala); } catch (e) {}
  }
  function ubahTeks(langkah) { skala = Math.min(130, Math.max(85, skala + langkah)); terapkanTeks(); }
  $("besar").addEventListener("click", () => ubahTeks(10));
  $("kecil").addEventListener("click", () => ubahTeks(-10));
  terapkanTeks();