// Soal 1

// const mahasiswa = {
//   alice: { math: 85, english: 90, science: 88 },
//   bob: { math: 78, english: 85, science: 82 },
//   carol: { math: 92, english: 89, science: 94 }
// };


// const denganNilai = Object.entries(mahasiswa).map(([nama, { math, english, science }]) => {
//   const nilaiArr = [math, english, science];
//   const rataTugas = nilaiArr.reduce((a, b) => a + b, 0) / nilaiArr.length;
//   const nilaiAkhir = rataTugas * 0.3 + english * 0.3 + science * 0.4; 
//   return { nama, rataTugas, nilaiAkhir, math, english, science };
// });


// const lulus = denganNilai.filter(s => s.nilaiAkhir >= 80);


// const terbaik = denganNilai.reduce((top, current) =>
//   current.nilaiAkhir > top.nilaiAkhir ? current : top
// );


// const laporan = denganNilai.map(({ nama, rataTugas, nilaiAkhir }) =>
//   `${nama} -> Rata Tugas: ${rataTugas.toFixed(2)}, Nilai Akhir: ${nilaiAkhir.toFixed(2)}`
// );


// console.log("Siswa yang lulus:", lulus.map(s => s.nama));
// console.log("Siswa terbaik:", terbaik.nama);
// console.log("Laporan:");
// laporan.forEach(line => console.log(line));



//Soal 2


// const playlist = [
//     { judul: "Al-Fatihah", qari: "Mishary Rashid", durasi: 42, juz: 1 },
//     { judul: "Al-Baqarah", qari: "Abdul Rahman As-Sudais", durasi: 7380, juz: 1 },
//     { judul: "Ar-Rahman", qari: "Saad Al-Ghamdi", durasi: 810, juz: 27 },
//     { judul: "Al-Mulk", qari: "Maher Al Muaiqly", durasi: 540, juz: 29 }
// ];


// const juz1 = playlist.filter(({ juz }) => juz === 1);
// console.log("1.", juz1);


// const totalDurasi = playlist.reduce((total, { durasi }) => total + durasi, 0);
// console.log("2. Total:", 
//     totalDurasi, "detik",
//     `(${(totalDurasi / 60).toFixed(1)} menit atau ${(totalDurasi / 3600).toFixed(2)} jam)`
// );


// const listSuratQari = playlist.map(({ judul, qari }) => `${judul} - ${qari}`);
// console.log("3.", listSuratQari);


// const murottalTerpanjang = playlist.reduce((terpanjang, current) => 
//     current.durasi > terpanjang.durasi ? current : terpanjang
// );
// console.log("4.", `${murottalTerpanjang.judul} (${murottalTerpanjang.durasi} detik atau ${(murottalTerpanjang.durasi / 60).toFixed(0)} menit)`);


// const murottalBaru = { judul: "Yasin", qari: "Al-Afasy", durasi: 1200, juz: 23 };
// const playlistBaru = [murottalBaru, ...playlist];
// console.log("5.", playlistBaru);




// //Soal 3


// const pengeluaran = [
//     { hari: "Senin", kategori: "makan", jumlah: 25000 },
//     { hari: "Senin", kategori: "transport", jumlah: 15000 },
//     { hari: "Selasa", kategori: "makan", jumlah: 30000 },
//     { hari: "Selasa", kategori: "hiburan", jumlah: 50000 },
//     { hari: "Rabu", kategori: "makan", jumlah: 20000 }
// ];

// const total = pengeluaran.reduce((sum, { jumlah }) => sum + jumlah, 0);
// console.log("1. Total: Rp", total.toLocaleString("id-ID"));


// const byKategori = pengeluaran.reduce((acc, { kategori, jumlah }) => {
//     return { ...acc, [kategori]: (acc[kategori] || 0) + jumlah };
// }, {});
// console.log("2.", byKategori);


// const byHari = pengeluaran.reduce((acc, { hari, jumlah }) => {
//     return { ...acc, [hari]: (acc[hari] || 0) + jumlah };
// }, {});
// console.log("3.", byHari);


// const terbesar = pengeluaran.reduce((max, curr) =>
//     curr.jumlah > max.jumlah ? curr : max //max gunanya untuk menyimpan nilai terbesar
// );
// console.log("4.", terbesar);


// const filter25 = pengeluaran.filter(({ jumlah }) => jumlah >= 25000);
// console.log("5.", filter25);



// SOAL 4


// const kontakLama = { Mama: "08123456789", Papa: "08987654321" };
// const kontakBaru = [["adik", "08111222333"], ["kakak", "08444555666"]];


// const kontak = { ...kontakLama, ...Object.fromEntries(kontakBaru) };
// console.log("1.", kontak);


// const semuaNomor = Object.values(kontak);
// console.log("2.", semuaNomor);


// const format = Object.entries(kontak).map(([nama, nomor]) =>
//     `${nama.charAt(0).toUpperCase() + nama.slice(1)}: ${nomor}`
// );
// console.log("3.", format);


// const denganPrefix = Object.fromEntries(
//     Object.entries(kontak).map(([nama, nomor]) => {
//         const nomorBaru = nomor.startsWith("0") ? `+62${nomor.slice(1)}` : nomor;
//         return [nama, nomorBaru];
//     })
// );
// console.log("4.", denganPrefix);



// SOAL 5


const nilaiKelas = [
    { nama: "Alice", tugas: [80, 85, 90], uts: 88, uas: 92 },
    { nama: "Bob", tugas: [75, 80, 85], uts: 82, uas: 86 },
    { nama: "Carol", tugas: [90, 95, 88], uts: 91, uas: 89 }
];


const rataTugas = nilaiKelas.map(({ nama, tugas }) => {
    const avg = tugas.reduce((a, b) => a + b, 0) / tugas.length;
    return { nama, rataTugas: avg };
});
console.log("1.", rataTugas.map(s => `${s.nama}: ${s.rataTugas}`));


const nilaiAkhir = nilaiKelas.map(({ nama, tugas, uts, uas }) => {
    const avgTugas = tugas.reduce((a, b) => a + b, 0) / tugas.length;
    const akhir = avgTugas * 0.3 + uts * 0.3 + uas * 0.4;
    return { nama, nilaiAkhir: parseFloat(akhir.toFixed(1)) };//parseFloat() digunakan untuk mengkonversi nilai akhir jadi tipe data number
});
console.log("2.", nilaiAkhir.map(s => `${s.nama}: ${s.nilaiAkhir}`));


const lulus = nilaiAkhir.filter(({ nilaiAkhir }) => nilaiAkhir >= 80);
console.log("3.", lulus.map(s => s.nama + " (Lulus)"));


const terbaik = nilaiAkhir.reduce((max, curr) =>
    curr.nilaiAkhir > max.nilaiAkhir ? curr : max
);
console.log("4.", `${terbaik.nama} (nilai akhir tertinggi)`);


const laporan = nilaiAkhir.map(({ nama, nilaiAkhir }) =>
    `${nama}: ${nilaiAkhir} (${nilaiAkhir >= 80 ? "Lulus" : "Tidak Lulus"})`
);
console.log("5.", laporan);


//CATATAN !

// Sebagian dari pengerjaan Soal ini menggunakan AI dan sebagian saya kerjakan sendiri (AI BUKAN SEBAGAI JOKI, TETAPI SEBAGAI ALAT BANTU/MENTOR yang membantu saya menjelaskan dalam syntax2 yang belom diketahui)