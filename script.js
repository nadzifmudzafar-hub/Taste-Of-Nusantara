// --- 1. Data Kuliner Nusantara (Array of Objects) ---
const culinaryData = [
    {
        nama: "Rendang Daging Sapi",
        asal: "Sumatera Barat",
        gambar: "https://asset.kompas.com/crops/dE1roQdWJGPUYoY-2V4AzhPoDcc=/0x3:977x654/1200x800/data/photo/2020/06/30/5efaf91e0ec2c.jpg",
        penjelasan: "Rendang adalah hidangan daging (biasanya sapi) yang dimasak perlahan dalam santan dan bumbu rempah-rempah hingga kering. Proses memasak bisa memakan waktu berjam-jam, menghasilkan daging yang empuk dengan cita rasa kaya, pedas, dan aroma rempah yang kuat.",
        bahanBaku: [
            "Daging Sapi (potongan besar)",
            "Santan murni (kental dan encer)",
            "Bumbu halus (Cabai merah, Bawang Merah/Putih, Jahe, Kunyit, Lengkuas, Kemiri)",
            "Daun-daunan (Daun kunyit, daun jeruk, serai)"
        ],
        prosesPembuatan: [
            "Tumis bumbu halus hingga harum.",
            "Masukkan santan dan daun-daunan, didihkan.",
            "Masukkan potongan daging, masak dengan api kecil.",
            "Aduk sesekali hingga santan mengering dan bumbu meresap sempurna, daging empuk, dan warna kecoklatan."
        ]
    },
    {
        nama: "Sate Lilit Ikan",
        asal: "Bali",
        gambar:"https://bisnisukm.com/uploads/2015/01/Sate-Lilit-Bali-720x478.jpg",
        bahanBaku: [
            "Daging Ikan Tenggiri Cincang (atau Ayam/Babi)",
            "Kelapa parut sangrai",
            "Bumbu Basa Genep (Bawang Merah/Putih, Cabai, Kunyit, Kencur, Jahe, Lengkuas, Serai)",
            "Batang serai atau tusuk sate bambu"
        ],
        prosesPembuatan: [
            "Campur daging cincang dengan kelapa parut dan bumbu basa genep yang sudah dihaluskan.",
            "Aduk rata hingga adonan menyatu dan bisa dibentuk.",
            "Lilitkan adonan pada batang serai atau tusuk sate.",
            "Panggang sate lilit di atas bara api hingga matang merata dan berwarna keemasan."
        ]
    },
    {
        nama: "Soto Ayam Lamongan",
        asal: "Jawa Timur",
        gambar: "https://asset.kompas.com/crops/K_zJZAsinC2YWJM1n1w2TDUsBB4=/0x0:1000x667/1200x800/data/photo/2024/01/16/65a5dac64a34e.jpg",
        penjelasan: "Soto Ayam Lamongan adalah sup ayam berkuah kuning bening yang kaya rempah, dikenal khas dengan taburan *koya* (campuran kerupuk udang dan bawang putih) yang gurih. Disajikan hangat dengan irisan telur, suwiran ayam, bihun, dan sambal.",
        bahanBaku: [
            "Ayam utuh atau potongan",
            "Bumbu halus (Kunyit, Jahe, Bawang Merah/Putih, Kemiri, ketumbar)",
            "Daun jeruk, Serai, Lengkuas",
            "Pelengkap: Nasi, bihun, irisan kol, telur rebus, seledri, bawang goreng, koya."
        ],
        prosesPembuatan: [
            "Rebus ayam hingga matang, ambil kaldunya. Goreng ayam sebentar lalu suwir-suwir.",
            "Tumis bumbu halus hingga harum, masukkan ke dalam kaldu.",
            "Masak hingga mendidih dan bumbu meresap.",
            "Sajikan kaldu panas dengan semua bahan pelengkap, suwiran ayam, dan taburan koya."
        ]
    },
    {
        nama: "Pempek Kapal Selam",
        asal: "Sumatera Selatan (Palembang)",
        gambar: "https://sumateraekspres.bacakoran.co/upload/f38a4cdc28a4502e03db9609b84e5a89.jpg",
        bahanBaku: [
            "Daging Ikan Tenggiri Giling",
            "Tepung Sagu",
            "Telur Ayam (untuk isian)",
            "Kuah Cuko (Gula merah, Cuka, Bawang Putih, Cabai, Asam Jawa, Ebi)"
        ],
        prosesPembuatan: [
            "Campur daging ikan giling dengan air dan bumbu.",
            "Tambahkan sagu sedikit demi sedikit, uleni hingga adonan bisa dibentuk.",
            "Bentuk adonan menjadi seperti kantung, buat cekungan dan isi dengan telur ayam.",
            "Tutup rapat adonan agar telur tidak bocor saat direbus.",
            "Rebus pempek dalam air mendidih hingga mengapung dan matang, lalu goreng sebentar hingga kecoklatan.",
            "Sajikan dengan cuko kental dan irisan timun."
        ]
    },
    {
        nama: "Gudeg Nangka",
        asal: "Daerah Istimewa Yogyakarta",
        gambar: "https://image.idntimes.com/post/20240419/whatsapp-image-2024-04-19-at-083830-b7ef9a70774bcfd978170194baac23ff-8f82a53c273371bb3b39242a6a394e4d.jpeg",
        penjelasan: "Gudeg adalah hidangan khas Yogyakarta yang terbuat dari nangka muda (gori) yang dimasak dengan santan, gula merah, dan bumbu rempah dalam waktu lama (berjam-jam). Rasa yang dihasilkan cenderung manis dan gurih, berwarna coklat kemerahan karena daun jati.",
        bahanBaku: [
            "Nangka muda (gori)",
            "Santan kental",
            "Gula Merah (aren)",
            "Bumbu halus (Bawang Merah/Putih, Ketumbar, Kemiri, Lengkuas, Jahe)",
            "Daun jati (untuk warna), daun salam, serai",
            "Pelengkap: Krecek (sambal goreng kulit sapi), telur pindang, dan ayam opor."
        ],
        prosesPembuatan: [
            "Nangka muda direbus atau dikukus sebentar.",
            "Susun daun jati di dasar panci, masukkan nangka, bumbu halus, santan, gula merah, dan rempah lainnya.",
            "Masak dengan api sangat kecil selama 8-10 jam hingga bumbu meresap, nangka empuk, dan kuah mengering (proses *nyekot*).",
            "Sajikan bersama krecek, telur, dan lauk lainnya."
        ]
    },
    {
        nama: "Papeda dan Ikan Kuah Kuning",
        asal: "Papua dan Maluku",
        gambar: "https://hypeabis.id/assets/content/20230711170714000000papedaikankuning3594887241.jpg",
        penjelasan: "Papeda adalah makanan pokok berupa bubur sagu kental yang memiliki tekstur seperti lem, berwarna putih. Papeda tidak memiliki rasa kuat dan biasanya disantap bersama Ikan Kuah Kuning yang kaya rasa asam dan kunyit.",
        bahanBaku: [
            "Tepung Sagu",
            "Ikan (Tongkol, Kakap, atau Gabus)",
            "Bumbu Kuah Kuning (Kunyit, Jahe, Bawang Merah/Putih, Belimbing Wuluh/Jeruk Nipis, Kemiri, Cabai)"
        ],
        prosesPembuatan: [
            "Tepung sagu dicampur air dingin hingga larut.",
            "Panaskan air hingga mendidih, lalu siramkan perlahan ke larutan sagu sambil diaduk cepat menggunakan garpu atau sumpit hingga mengental, bening, dan menjadi bubur.",
            "Ikan dibersihkan, lalu dimasak dalam kuah bumbu kuning yang pedas, asam, dan gurih.",
            "Papeda dimakan dengan cara digulung menggunakan sumpit dan dicelupkan ke dalam kuah ikan, atau langsung disendok."
        ]
    },
    {
        nama: "Gado-gado Jakarta",
        asal: "DKI Jakarta",
        gambar: "https://nibble-images.b-cdn.net/nibble/original_images/gado_gado_enak_di_jakarta_01_c605bd329a.jpg?class=large",
        penjelasan: "Gado-gado adalah salah satu salad khas Indonesia yang berisi berbagai macam sayuran rebus atau mentah (seperti kacang panjang, tauge, kentang, dan kangkung), disiram dengan saus kacang yang khas dan kental, serta dilengkapi dengan kerupuk dan bawang goreng.",
        bahanBaku: [
            "Sayuran rebus (Kacang panjang, tauge, kentang, labu siam, kangkung)",
            "Sayuran mentah (Selada, mentimun)",
            "Saus Kacang (Kacang tanah goreng, gula merah, asam jawa, cabai, bawang putih, jeruk limau)",
            "Pelengkap: Telur rebus, tahu/tempe goreng, kerupuk udang/emping, bawang goreng."
        ],
        prosesPembuatan: [
            "Rebus semua sayuran hingga matang, tiriskan.",
            "Haluskan bumbu saus kacang hingga kental dan tercampur rata.",
            "Tata sayuran, potongan tahu/tempe, dan telur dalam piring.",
            "Siram dengan saus kacang yang melimpah.",
            "Beri taburan bawang goreng dan sajikan dengan kerupuk."
        ]
    },
    {
        nama: "Rawon",
        asal: "Jawa Timur",
        gambar: "https://img-global.cpcdn.com/steps/9e5e9b36d6228a39/400x400cq80/photo.jpg",
        penjelasan: "Rawon adalah masakan sup daging berkuah hitam khas Jawa Timur. Warna hitamnya berasal dari kluwek (biji picung) yang menjadi bumbu utama. Rawon memiliki cita rasa gurih, sedikit manis, dan sangat kaya rempah, sering disajikan dengan tauge pendek dan telur asin.",
        bahanBaku: [
            "Daging sapi (biasanya sandung lamur)",
            "Kluwek (biji picung)",
            "Bumbu halus (Bawang merah/putih, ketumbar, kemiri, kunyit, jahe, lengkuas)",
            "Daun jeruk, serai, daun salam",
            "Pelengkap: Nasi, tauge pendek, telur asin, kerupuk udang, sambal."
        ],
        prosesPembuatan: [
            "Rebus daging hingga empuk, potong-potong.",
            "Tumis bumbu halus dan kluwek yang sudah dihaluskan hingga harum.",
            "Masukkan daging ke dalam tumisan bumbu, aduk rata.",
            "Tambahkan kaldu rebusan daging, masak hingga mendidih dan bumbu meresap sempurna. Sajikan hangat dengan pelengkap."
        ]
    },
    {
        nama: "Coto Makassar",
        asal: "Sulawesi Selatan (Makassar)",
        gambar: "https://asset.kompas.com/crops/rlT1dhubq-lGp812cCvqp4JeGHU=/32x7:1000x653/1200x800/data/photo/2022/06/19/62ae88c4a1690.jpeg",
        penjelasan: "Coto Makassar adalah hidangan berkuah kental khas Makassar yang terbuat dari jeroan sapi (atau daging sapi) yang direbus dalam waktu lama, lalu disajikan dengan kuah kaya rempah yang khas dengan campuran kacang tanah.",
        bahanBaku: [
            "Daging sapi dan jeroan (usus, babat, paru)",
            "Kacang tanah sangrai",
            "Bumbu halus (Bawang merah/putih, kemiri, ketumbar, jintan, pala, merica, jahe, lengkuas)",
            "Daun salam, serai, daun jeruk",
            "Pelengkap: Ketupat/buras, irisan daun bawang, bawang goreng, sambal tauco."
        ],
        prosesPembuatan: [
            "Rebus jeroan dan daging sapi hingga empuk, potong-potong. Sisihkan kaldunya.",
            "Tumis bumbu halus hingga harum.",
            "Masukkan potongan jeroan/daging ke dalam tumisan bumbu, aduk rata.",
            "Masukkan kaldu rebusan, tambahkan kacang tanah yang sudah dihaluskan, masak hingga kuah mengental dan bumbu meresap.",
            "Sajikan hangat dengan ketupat/buras dan pelengkap."
        ]
    },
    {
        nama: "Mie Aceh",
        asal: "Aceh",
        gambar: "https://image.idntimes.com/post/20250205/mie-aceh-udang-435ce592ac592fab5318469135bf0f70.jpg",
        penjelasan: "Mie Aceh adalah hidangan mie pedas bercita rasa kaya rempah khas Aceh. Disajikan dengan irisan daging sapi, seafood (udang/cumi), atau kombinasinya, serta dilengkapi dengan acar bawang merah, irisan mentimun, dan kerupuk emping.",
        bahanBaku: [
            "Mie kuning basah",
            "Daging sapi, udang, atau cumi",
            "Bumbu halus (Bawang merah/putih, cabai merah/rawit, kunyit, jahe, kemiri, ketumbar, jintan, kapulaga)",
            "Tomat, tauge, kol",
            "Kecap manis, cuka, garam"
        ],
        prosesPembuatan: [
            "Tumis bumbu halus hingga harum, masukkan daging/seafood, masak hingga matang.",
            "Masukkan sayuran (kol, tauge), aduk rata.",
            "Tambahkan mie kuning, kecap, cuka, dan sedikit air/kaldu. Aduk cepat hingga semua bumbu meresap dan mie matang.",
            "Sajikan hangat dengan acar bawang merah, irisan mentimun, dan kerupuk emping."
        ]
    },
    {
        nama: "Serabi Solo",
        asal: "Jawa Tengah (Solo)",
        gambar: "https://assets.promediateknologi.id/crop/0x0:0x0/0x0/webp/photo/p3/169/2025/03/29/e92266457a306880104aeb09d77d900f-3803787062.jpg",
        penjelasan: "Serabi Solo adalah kue tradisional yang terbuat dari tepung beras dan santan, dimasak di atas wajan kecil khusus. Memiliki tekstur lembut, bagian bawah sedikit gosong dengan pinggiran renyah, dan seringkali diberi topping manis atau gurih.",
        bahanBaku: [
            "Tepung beras",
            "Santan kental",
            "Gula pasir, garam",
            "Ragi instan",
            "Topping: Nangka, cokelat meses, pisang, keju."
        ],
        prosesPembuatan: [
            "Campur tepung beras, gula, garam, dan ragi. Aduk rata.",
            "Tambahkan santan sedikit demi sedikit sambil diaduk hingga menjadi adonan kental.",
            "Diamkan adonan selama beberapa jam hingga mengembang.",
            "Panaskan wajan serabi, tuang adonan, masak hingga matang dan berongga. Tambahkan topping di atasnya. Sajikan hangat."
        ]
    },
    {
        nama: "Kerak Telor",
        asal: "DKI Jakarta",
        gambar: "https://indonesiakaya.com/wp-content/uploads/2023/04/kt_Artboard_9-scaled.jpg",
        bahanBaku: [
            "Beras ketan putih",
            "Telur ayam atau telur bebek",
            "Ebi (udang kering) sangrai",
            "Kelapa parut sangrai",
            "Bumbu halus (Cabai, bawang merah, kencur, jahe, merica)",
            "Bawang goreng"
        ],
        prosesPembuatan: [
            "Rendam ketan putih. Siapkan adonan telur, bumbu halus, ebi, dan kelapa sangrai.",
            "Panaskan wajan kecil di atas arang. Masukkan sedikit ketan yang sudah direndam.",
            "Tuang adonan telur dan bumbu di atas ketan, ratakan.",
            "Masak hingga matang dan bagian bawah menjadi kerak, balik sebentar. Taburi bawang goreng sebelum diangkat. Sajikan hangat."
        ]
    },
    {
        nama: "Bika Ambon",
        asal: "Sumatera Utara (Medan)",
        gambar: "https://cdn.rri.co.id/berita/Singaraja/o/1740016270382-IMG_20250218_083237/pcd70kj4xc25riq.jpeg",
        bahanBaku: [
            "Tepung tapioka",
            "Santan kental",
            "Gula pasir",
            "Telur bebek",
            "Bumbu rempah (Serai, daun jeruk, kunyit)",
            "Ragi"
        ],
        prosesPembuatan: [
            "Masak santan dengan rempah hingga mendidih, dinginkan.",
            "Campur tepung tapioka, gula, dan ragi.",
            "Kocok telur hingga mengembang.",
            "Campur semua bahan menjadi satu, aduk rata dan diamkan (fermentasi) selama 6-8 jam.",
            "Panggang adonan di loyang khusus dengan api kecil hingga matang dan berserat. Sajikan setelah dingin."
        ]
    },
    {
        nama: "Klepon",
        asal: "Jawa",
        gambar: "https://www.unileverfoodsolutions.co.id/dam/global-ufs/mcos/SEA/calcmenu/recipes/ID-recipes/appetisers/klepon/main-header.jpg",
        penjelasan: "Klepon adalah kue basah tradisional Indonesia yang terbuat dari tepung beras ketan, dibentuk bulat-bulat, dan diisi dengan gula merah cair. Permukaannya dilumuri parutan kelapa. Ciri khasnya adalah gula merah yang 'meletus' di mulut saat digigit.",
        bahanBaku: [
            "Tepung ketan",
            "Gula merah sisir",
            "Air daun suji/pandan (untuk warna hijau)",
            "Kelapa parut (untuk pelapis)",
            "Air kapur sirih (sedikit)"
        ],
        prosesPembuatan: [
            "Campur tepung ketan dengan air suji/pandan hingga menjadi adonan yang bisa dipulung.",
            "Ambil sedikit adonan, pipihkan, isi dengan gula merah sisir, lalu bulatkan kembali.",
            "Rebus klepon di air mendidih hingga mengapung (tanda matang).",
            "Angkat klepon, gulingkan di atas kelapa parut kukus. Sajikan."
        ]
    },
    {
        nama: "Sate Padang",
        asal: "Sumatera Barat",
        gambar: "https://radarlampung.bacakoran.co/upload/ae348f1bff19ec6f336caa2d03740c68.jpeg",
        penjelasan: "Sate Padang adalah sate khas Minangkabau yang menggunakan irisan daging sapi, lidah, atau jeroan yang direbus dan dibakar. Dagingnya disajikan dengan kuah kental kuning yang kaya rempah (tidak menggunakan kacang), berbeda dengan sate Jawa.",
        bahanBaku: [
            "Daging sapi, lidah, atau jeroan",
            "Tepung beras (untuk pengental kuah)",
            "Bumbu halus (Cabai, bawang merah/putih, kunyit, jahe, ketumbar, jintan, kunyit)",
            "Daun kunyit, serai, daun jeruk"
        ],
        prosesPembuatan: [
            "Daging dan jeroan direbus dengan bumbu hingga empuk, lalu dipotong-potong dan ditusuk.",
            "Sisa kaldu dan bumbu dimasak kembali, ditambahkan tepung beras untuk mengentalkan kuah.",
            "Sate dibakar sebentar hingga harum.",
            "Sajikan sate di atas piring, disiram kuah kental, ditaburi bawang goreng. Makan dengan ketupat."
        ]
    }
    // TAMBAHKAN KULINER LAINNYA DI SINI SESUAI KEBUTUHAN ANDA!
];

// --- 2. Fungsi Dinamis untuk Membuat Kartu Kuliner (Paling Bagus) ---

function createFoodCard(food) {
    // Membuat elemen utama 'food-card'
    const card = document.createElement('div');
    card.classList.add('food-card');
    card.setAttribute('data-nama', food.nama.toLowerCase());

    // Membangun list bahan baku (ul)
    const ulBahan = food.bahanBaku.map(item => `<li>${item}</li>`).join('');

    // Membangun list proses pembuatan (ol)
    const olProses = food.prosesPembuatan.map(item => `<li>${item}</li>`).join('');

    // Isi konten HTML untuk setiap kartu
    card.innerHTML = `
        <img src="${food.gambar}" alt="${food.nama}">
        <h3>${food.nama}</h3>
        <p class="asal">Asal: ${food.asal}</p>
        <div class="food-details hidden">
            <h4>Penjelasan:</h4>
            <p>${food.penjelasan}</p>
            <h4>Bahan Baku Utama:</h4>
            <ul>${ulBahan}</ul>
            <h4>Proses Pembuatan Singkat:</h4>
            <ol>${olProses}</ol>
        </div>
        <button class="details-button" onclick="toggleDetails(this)">Lihat Detail</button>
    `;
    return card;
}

function renderFoodCards(data) {
    const container = document.getElementById('food-results');
    container.innerHTML = ''; // Bersihkan konten lama
    
    // Tampilkan pesan 'tidak ditemukan' jika data kosong
    const noResults = document.getElementById('no-results');
    if (data.length === 0) {
        noResults.style.display = 'block';
    } else {
        noResults.style.display = 'none';
        data.forEach(food => {
            container.appendChild(createFoodCard(food));
        });
    }
}

// --- 3. Fungsionalitas Slideshow ---
let slideIndex = 1;
function plusSlides(n) {
    showSlides(slideIndex += n);
}

function showSlides(n) {
    let i;
    let slides = document.getElementsByClassName("slide");
    if (n > slides.length) {slideIndex = 1}    
    if (n < 1) {slideIndex = slides.length}
    for (i = 0; i < slides.length; i++) {
        slides[i].style.display = "none";  
    }
    slides[slideIndex-1].style.display = "block";  
}

// --- 4. Fungsionalitas Tampilkan Detail Kuliner ---
function toggleDetails(button) {
    const card = button.closest('.food-card');
    const details = card.querySelector('.food-details');

    details.classList.toggle('visible');

    if (details.classList.contains('visible')) {
        button.textContent = "Sembunyikan Detail";
    } else {
        button.textContent = "Lihat Detail";
    }
}

// --- 5. Fungsionalitas Pencarian Kuliner (Diperbarui) ---
function searchFood() {
    const input = document.getElementById('search-input').value.toLowerCase();
    
    // Filter data kuliner berdasarkan input pencarian
    const filteredData = culinaryData.filter(food => {
        // Cari di nama, asal, atau penjelasan
        return food.nama.toLowerCase().includes(input) || 
               food.asal.toLowerCase().includes(input) || 
               food.penjelasan.toLowerCase().includes(input);
    });

    renderFoodCards(filteredData);
}

// --- INISIALISASI (Dijalankan saat halaman selesai dimuat) ---
document.addEventListener('DOMContentLoaded', () => {
    // 1. Tampilkan semua kuliner saat pertama kali load
    renderFoodCards(culinaryData);
    
    // 2. Inisialisasi Slideshow
    showSlides(slideIndex);
});
// Data yang seharusnya didapatkan dari API atau sumber data lainnya
const dataPerusahaan = {
    jumlahKlien: 263,
    tahunDidirikan: 2025
};

// Fungsi untuk memperbarui statistik pada halaman
function updateStatistik() {
    const elemenKlien = document.getElementById('jumlah-klien');
    
    // Memformat angka dan menampilkannya kembali di HTML
    elemenKlien.textContent = `${dataPerusahaan.jumlahKlien.toLocaleString('id-ID')}+`;
    
    console.log('Statistik Tentang Kami telah diperbarui.');
}

// Panggil fungsi saat halaman selesai dimuat
document.addEventListener('DOMContentLoaded', updateStatistik);

// Anda juga bisa menambahkan fungsi animasi counter di sini.