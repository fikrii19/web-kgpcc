/* ===== PENGGUNAAN RUANGAN: data dan tampilan ===== */
(() => {

  /* ===== DATA: edit di sini, tampilan otomatis ter-update ===== */
  /* ===== KONTAK PELAPORAN: ganti nomor di sini, semua ruangan ikut berubah ===== */
  const KONTAK = { nomor: "081211054219", tampil: "0812-1105-4219" };

  /* ===== FOTO RUANGAN: gambar disimpan langsung di file ini (data URI) ===== */
  const gambar = {
    km1: "img/km1.jpg",
    km2: "img/km2.jpg",
    km3: "img/km3.jpg",
    kantin1: "img/kantin1.jpg",
    arsip1: "img/arsip1.jpg"
  };
  const foto = {
    arsip: [
      { src: gambar.arsip1, ket: "Ruang arsip: rak dokumen di sisi kiri, meja kerja bersekat di tengah, lemari kaca di belakang." }
    ],
    kantin: [
      { src: gambar.kantin1, ket: "Area kantin: stand jajanan, etalase, dan rangka atap kayu." }
    ],
    kamarMandi: [
      { src: gambar.km1, ket: "Jendela ventilasi: bilah kayu mengelupas dan cermin retak." },
      { src: gambar.km2, ket: "Bilik kamar mandi: ember, keran, dan pintu." },
      { src: gambar.km3, ket: "Bilik kosong di deretan kamar mandi." }
    ]
  };

  const barangArsip = [
    { nama: "Rak dan lemari arsip", cara: "Taruh dokumen sesuai label rak. Jangan menumpuk di atas rak." },
    { nama: "Ordner dan map",       cara: "Satu map untuk satu jenis dan periode. Isi tidak lebih dari kapasitas." },
    { nama: "Label dan spidol",     cara: "Tulis label dengan jelas. Kembalikan spidol dan tutup rapat." },
    { nama: "Perforator dan stapler", cara: "Lubangi atau jepit dokumen sebelum dimasukkan ke ordner." },
    { nama: "Buku log",             cara: "Isi setiap kali menyimpan atau mengambil dokumen." }
  ];

  const menu = [
    { nama: "Nasi ayam",   kategori: "Makanan", harga: 15000, ket: "Dengan lalapan" },
    { nama: "Mie goreng",  kategori: "Makanan", harga: 12000, ket: "Telur opsional" },
    { nama: "Nasi telur",  kategori: "Makanan", harga: 10000, ket: "" },
    { nama: "Es teh",      kategori: "Minuman", harga: 4000,  ket: "" },
    { nama: "Air mineral", kategori: "Minuman", harga: 3000,  ket: "" },
    { nama: "Jus jeruk",   kategori: "Minuman", harga: 8000,  ket: "" },
    { nama: "Gorengan",    kategori: "Camilan", harga: 2000,  ket: "Per buah" },
    { nama: "Roti bakar",  kategori: "Camilan", harga: 7000,  ket: "" }
  ];

  /* ===== DATA SARAN per ruangan: edit atau tambah di sini ===== */
  const saran = {
    arsip: [
      { judul: "Pasang AC",
        alasan: "Suhu dan kelembapan yang stabil menjaga kertas tidak lembap, berjamur, atau menguning, dan membuat petugas nyaman bekerja.",
        tips: ["Usahakan suhu stabil, jangan terlalu sering nyala-mati.",
               "Jaga pintu tetap tertutup supaya udara dingin tidak keluar.",
               "Jangan taruh dokumen tepat di bawah hembusan AC.",
               "Bersihkan filter AC berkala agar debu tidak menyebar ke dokumen."] }
    ],
    kantin: [
      { judul: "Barcode (QR code) di tiap stand",
        alasan: "Pembeli tinggal scan untuk melihat menu dan harga stand, jadi tidak perlu antre hanya untuk bertanya.",
        tips: ["Beri tulisan \"Scan untuk lihat menu\" di dekat kodenya.",
               "Cetak cukup besar supaya mudah di-scan.",
               "Halaman menu yang dituju harus online agar bisa dibuka dari HP pembeli."] }
    ],
    kamarMandi: [
      { judul: "Pasang kaca",
        alasan: "Kaca di atas wastafel membantu pengguna merapikan diri dan membuat ruangan terasa lebih terawat.",
        tips: ["Pasang di atas wastafel pada tinggi yang pas untuk semua pengguna.",
               "Pilih kaca dengan tepi yang dihaluskan agar aman.",
               "Jangan dicoret atau ditempeli stiker, dan lap secara rutin."] },
      { judul: "Tempel poster doa masuk dan keluar",
        alasan: "Poster jadi pengingat supaya pengguna masuk dan keluar kamar mandi dengan tertib dan tidak lupa berdoa.",
        tips: ["Doa umumnya dibaca di luar kamar mandi, jadi tempel poster di dinding luar dekat pintu.",
               "Pakai huruf cukup besar dan bahan tahan lembap, misalnya dilaminasi.",
               "Periksa tulisan doa ke guru agama sebelum dicetak."] }
    ]
  };

  /* Stand kantin. Mau tampilkan QR asli? Simpan gambarnya di folder qr
     lalu isi, misalnya:  qr: "qr/stand-1.png"  */
  const stands = [
    { nama: "Stand 1", jual: "Nasi dan lauk (contoh)" },
    { nama: "Stand 2", jual: "Mie dan gorengan (contoh)" },
    { nama: "Stand 3", jual: "Minuman (contoh)" }
  ];

  /* ===== FUNGSI BANTU ===== */
  // textContent dipakai (bukan innerHTML) supaya data aman dari injeksi HTML
  function el(tag, className, text) {
    const e = document.createElement(tag);
    if (className) e.className = className;
    if (text) e.textContent = text;
    return e;
  }
  const rupiah = n => "Rp" + n.toLocaleString("id-ID");

  /* ===== RENDER: barang arsip ===== */
  const wadahBarang = document.getElementById("barangArsip");
  barangArsip.forEach(b => {
    const card = el("div", "card");
    card.append(el("h3", "", b.nama), el("p", "", b.cara));
    wadahBarang.append(card);
  });

  /* ===== RENDER: menu kantin dengan filter kategori ===== */
  const tabMenu = document.getElementById("tabMenu");
  const daftarMenu = document.getElementById("daftarMenu");
  const kategori = ["Semua", ...new Set(menu.map(m => m.kategori))];

  function tampilkanMenu(pilih) {
    daftarMenu.replaceChildren();
    menu.filter(m => pilih === "Semua" || m.kategori === pilih).forEach(m => {
      const kiri = el("div");
      kiri.append(el("b", "", m.nama));
      if (m.ket) kiri.append(el("small", "", m.ket));
      const baris = el("div", "menu");
      baris.append(kiri, el("span", "harga", rupiah(m.harga)));
      daftarMenu.append(baris);
    });
    tabMenu.querySelectorAll("button").forEach(t => t.classList.toggle("aktif", t.textContent === pilih));
  }
  kategori.forEach(k => {
    const t = el("button", "", k);
    t.type = "button";
    t.addEventListener("click", () => tampilkanMenu(k));
    tabMenu.append(t);
  });
  tampilkanMenu("Semua");

  /* ===== RENDER: saran, dipakai untuk 3 ruangan ===== */
  function tampilkanSaran(idWadah, daftar) {
    const wadah = document.getElementById(idWadah);
    daftar.forEach(s => {
      const card = el("div", "card");
      const ul = el("ul");
      s.tips.forEach(t => ul.append(el("li", "", t)));
      card.append(el("span", "badge", "Usulan"), el("h3", "", s.judul), el("p", "", s.alasan), ul);
      wadah.append(card);
    });
  }
  tampilkanSaran("saranArsip", saran.arsip);
  tampilkanSaran("saranKantin", saran.kantin);
  tampilkanSaran("saranKamarMandi", saran.kamarMandi);

  /* ===== RENDER: stand kantin + slot QR ===== */
  const daftarStand = document.getElementById("daftarStand");
  stands.forEach(s => {
    const card = el("div", "card");
    let qr;
    if (s.qr) { qr = el("img", "qr-img"); qr.src = s.qr; qr.alt = "QR code " + s.nama; }
    else { qr = el("div", "qr-slot", "Tempel QR code " + s.nama); }
    card.append(el("h3", "", s.nama), el("p", "", s.jual), qr);
    daftarStand.append(card);
  });


  /* ===== RENDER: galeri foto + lightbox ===== */
  const lightbox = document.getElementById("lightbox");
  const lbImg = document.getElementById("lbImg");
  const lbCap = document.getElementById("lbCap");
  function bukaFoto(f) {
    lbImg.src = f.src; lbImg.alt = f.ket; lbCap.textContent = f.ket;
    lightbox.showModal();
  }
  document.getElementById("lbTutup").addEventListener("click", () => lightbox.close());
  // klik area gelap di luar foto juga menutup
  lightbox.addEventListener("click", e => { if (e.target === lightbox) lightbox.close(); });

  function tampilkanGaleri(idWadah, daftar) {
    const wadah = document.getElementById(idWadah);
    daftar.forEach(f => {
      const fig = el("figure", "foto");
      const tombol = el("button");
      tombol.type = "button";
      tombol.setAttribute("aria-label", "Perbesar foto: " + f.ket);
      const img = el("img");
      img.src = f.src; img.alt = f.ket; img.loading = "lazy";
      tombol.append(img);
      tombol.addEventListener("click", () => bukaFoto(f));
      fig.append(tombol, el("figcaption", "", f.ket));
      wadah.append(fig);
    });
  }
  tampilkanGaleri("galeriArsip", foto.arsip);
  tampilkanGaleri("galeriKantin", foto.kantin);
  tampilkanGaleri("galeriKamarMandi", foto.kamarMandi);

  /* ===== RENDER: kotak kontak pelaporan, dipakai untuk 3 ruangan ===== */
  function tampilkanKontak(idWadah, namaRuangan) {
    const wadah = document.getElementById(idWadah);
    const pesan = "Halo, saya mau melapor dari " + namaRuangan + ". Ada kerusakan / barang habis: ";
    const wa = "https://wa.me/62" + KONTAK.nomor.replace(/^0/, "") + "?text=" + encodeURIComponent(pesan);
    const aksi = el("div", "lapor-aksi");
    const bWa = el("a", "btn wa", "Lapor lewat WhatsApp");
    bWa.href = wa; bWa.target = "_blank"; bWa.rel = "noopener";
    const bTel = el("a", "btn", "Telepon");
    bTel.href = "tel:" + KONTAK.nomor;
    aksi.append(bWa, bTel);
    wadah.append(
      el("h3", "", "Ada kerusakan atau barang habis?"),
      el("p", "", "Jangan didiamkan. Hubungi nomor ini dan sebutkan ruangannya serta bagian yang rusak atau barang yang habis."),
      el("p", "nomor", KONTAK.tampil),
      aksi
    );
  }
  tampilkanKontak("kontakArsip", "Ruang arsip");
  tampilkanKontak("kontakKantin", "Kantin");
  tampilkanKontak("kontakKamarMandi", "Kamar mandi");
})();
