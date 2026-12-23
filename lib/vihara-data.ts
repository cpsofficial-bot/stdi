import { sanghaImg } from '@/public/images/sangha';

export const stddiStats = {
  umatCountLabel: "15.000+",
};

export const stdiContact = {
  name: "Call Center STDI",
  phoneDisplay: "+62 822-7785-8188",
  whatsappHref:
    "https://wa.me/6282277858188?text=Namo%20Buddhaya%2C%20saya%20ingin%20bertanya%20mengenai%20STDI.",
};

export interface EventItemData {
  slug: string;
  title: string;
  category: string;
  date: string;
  dateLabel: string;
  time: string;
  location: string;
  image: string;
  isPoster?: boolean;
  excerpt: string;
  body: string;
  mapsUrl?: string;
  registrationUrl?: string;
  activities?: string[];
  requirements?: string[];
  donation?: {
    foundation: string;
    bank: string;
    accountNumber: string;
    note: string;
  };
  contacts?: Array<{
    label: string;
    phone: string;
    whatsappHref: string;
  }>;
}

export const events: EventItemData[] = [
  {
    slug: 'pabbajja-samanera-atthasilani-xvi',
    title: 'Pelatihan Pabbajjā Sāmaṇera dan Aṭṭhasīlanī ke-XVI',
    category: 'PROGRAM STDI',
    date: '2026-12-24',
    dateLabel: '24 Desember 2026 – 2 Januari 2027',
    time: '10 Hari · Vipassana Graha, Lembang',
    location:
      'Vipassana Graha, Jl. Kolonel Masturi No. 69, Sukajaya, Lembang, Kabupaten Bandung Barat, Jawa Barat',
    image: '/images/events/pabbajja-xvi-2026.jpg',
    isPoster: true,
    excerpt:
      'Saṅgha Theravāda Dhammayut Indonesia mengundang Anda untuk berbuat kebajikan dengan mengikuti Pabbajjā Sāmaṇera dan Aṭṭhasīlanī ke-XVI di Vipassana Graha, Lembang.',
    body: 'Sukhī Hontu, Namo Buddhāya. Saṅgha Theravāda Dhammayut Indonesia mengundang Anda untuk berbuat kebajikan dengan mengikuti Pelatihan Pabbajjā Sāmaṇera dan Aṭṭhasīlanī ke-XVI yang diselenggarakan pada 24 Desember 2026 – 2 Januari 2027 di Vipassana Graha, Lembang, Kabupaten Bandung Barat. Semoga dengan jasa kebajikan yang dilakukan membawa kebahagiaan, kesehatan, dan kebijaksanaan Dhamma bagi kita semua.',
    mapsUrl: 'https://maps.app.goo.gl/Ba5DVTLy9f8okZJj8',
    registrationUrl: 'https://forms.gle/QvnxRyxvnn1P2uae6',
    activities: [
      'Meditasi pengembangan diri.',
      'Pembelajaran Dhamma.',
      'Melatih kemandirian dan kedisiplinan.',
    ],
    requirements: [
      'Usia minimal 12 tahun dan maksimal 60 tahun.',
      'Sehat jasmani dan rohani.',
      'Wajib memiliki Surat Rekomendasi dari Cetiya / Vihara / Pusdiklat / Yayasan.',
      'Wajib memiliki Surat Izin dari Orang Tua / Wali / Suami / Istri.',
      'Diutamakan bagi yang belum pernah mengikuti program Pabbajjā.',
    ],
    donation: {
      foundation: 'Yayasan Bandung Sucinno Indonesia',
      bank: 'BCA',
      accountNumber: '1378 999 111',
      note: 'Cantumkan kode 12. Contoh: Rp. 200.012.-',
    },
    contacts: [
      {
        label: 'Call Center STDI',
        phone: '0822 7785 8188',
        whatsappHref: 'https://wa.me/6282277858188',
      },
      {
        label: 'Call Center Vipassana Graha',
        phone: '0812 2921 1879',
        whatsappHref: 'https://wa.me/6281229211879',
      },
      {
        label: 'Medkom Vipassana Graha',
        phone: '0813 5616 9350',
        whatsappHref: 'https://wa.me/6281356169350',
      },
    ],
  },
  {
    slug: 'pindapata-bersama-bhikkhu-sangha-2027',
    title: 'Piṇḍapāta Bersama Bhikkhu Saṅgha',
    category: 'PROGRAM STDI',
    date: '2027-01-01',
    dateLabel: 'Jumat, 1 Januari 2027',
    time: '07.00 WIB – selesai',
    location: 'Jl. Rawa Kutuk – Area Depan Lake Club House Alam Sutera',
    image: '/images/events/pindapata-awal-tahun-2027.webp',
    isPoster: true,
    excerpt:
      'Langkah awal tahun dengan kebaikan dan kebajikan. Vihāra Siddharta mengundang seluruh umat Buddha, keluarga, dan sahabat se-Dhamma untuk berdana kepada Bhikkhu Saṅgha.',
    body: 'Sukhī Hontu, Namo Buddhāya. Mengawali tahun yang baru, mari kita isi dengan sesuatu yang bermakna: bukan hanya dengan harapan dan resolusi baru, tetapi juga dengan menanamkan kebajikan melalui kesempatan berdana kepada Bhikkhu Saṅgha. Piṇḍapāta menjadi kesempatan bagi umat untuk mempraktikkan kemurahan hati melalui persembahan dana kepada Bhikkhu Saṅgha, sebuah kesempatan sederhana untuk memulai tahun dengan menumbuhkan ketulusan, kepedulian, dan semangat berbuat kebajikan. Mari luangkan waktu untuk hadir bersama keluarga dan sahabat, serta ajak rekan se-Dhamma untuk turut mengambil bagian. Semoga melalui kebajikan yang dilakukan, kita semua senantiasa memperoleh kebahagiaan, kedamaian, dan kesejahteraan.',
    contacts: [
      {
        label: 'Sekretariat Vihāra Siddharta',
        phone: '0877 7721 6915',
        whatsappHref: 'https://wa.me/6287777216915',
      },
      {
        label: 'Sdr. Hengky',
        phone: '0813 9829 9171',
        whatsappHref: 'https://wa.me/6281398299171',
      },
    ],
  },
  {
    slug: 'magha-puja-2027',
    title: 'Māgha Pūjā 2027',
    category: 'HARI BESAR BUDDHA',
    date: '2027-02-21',
    dateLabel: 'Minggu, 21 Februari 2027',
    time: 'Hari Suci Purnama Māgha',
    location: 'Seluruh Vihara Binaan STDI',
    image: '/images/events/magha-puja-2027.png',
    excerpt:
      'Memperingati empat peristiwa mulia berkumpulnya 1.250 Arahant dan pembabaran Ovāda Pāṭimokkha oleh Sang Buddha.',
    body: 'Hari Suci Māgha Pūjā jatuh pada hari purnama bulan Māgha (Minggu, 21 Februari 2027). Pada hari ini umat Buddha merenungkan inti ajaran Sang Buddha dalam Ovāda Pāṭimokkha: tidak melakukan segala bentuk kejahatan, senantiasa mengembangkan kebajikan, dan menyucikan batin.',
  },
  {
    slug: 'waisak-2027',
    title: 'Hari Raya Waisak 2571 BE (Visākha Pūjā)',
    category: 'HARI BESAR BUDDHA',
    date: '2027-05-20',
    dateLabel: 'Kamis, 20 Mei 2027',
    time: 'Hari Suci Purnama Visākha · Libur Nasional',
    location: 'Seluruh Vihara Binaan STDI',
    image: '/images/events/waisak-2027.png',
    excerpt:
      'Memperingati Tri Suci Waisak: kelahiran Pangeran Siddhattha, pencapaian Penerangan Sempurna, dan Mahāparinibbāna Sang Buddha.',
    body: 'Hari Raya Waisak 2571 BE (Visākha Pūjā) jatuh pada Kamis, 20 Mei 2027 (Libur Nasional, didahului Cuti Bersama Waisak pada 19 Mei 2027). Umat Buddha di berbagai vihara binaan STDI berkumpul untuk melaksanakan puja bakti, pradaksina, meditasi, serta praktik dana dan sila.',
  },
  {
    slug: 'atthami-puja-2027',
    title: 'Aṭṭhamī Pūjā 2027',
    category: 'HARI BESAR BUDDHA',
    date: '2027-05-28',
    dateLabel: 'Jumat, 28 Mei 2027',
    time: '8 Hari Setelah Purnama Waisak',
    location: 'Seluruh Vihara Binaan STDI',
    image: '/images/events/atthami-puja-2027.png',
    excerpt:
      'Peringatan hari kremasi jasad suci Sang Buddha delapan hari setelah Mahāparinibbāna, momen perenungan ketidakkekalan (anicca).',
    body: 'Aṭṭhamī Pūjā diperingati pada hari ke-8 bulan tua di bulan Visākha (Jumat, 28 Mei 2027) untuk mengenang peristiwa kremasi tubuh fisik Sang Buddha di Kusinārā serta merenungkan sifat ketidakkekalan segala sesuatu yang berkondisi.',
  },
  {
    slug: 'asalha-puja-2027',
    title: 'Āsāḷha Pūjā 2027',
    category: 'HARI BESAR BUDDHA',
    date: '2027-07-18',
    dateLabel: 'Minggu, 18 Juli 2027',
    time: 'Hari Suci Purnama Āsāḷha',
    location: 'Seluruh Vihara Binaan STDI',
    image: '/images/events/asalha-puja-2027.png',
    excerpt:
      'Memperingati khotbah pertama Sang Buddha (Dhammacakkappavattana Sutta) di Taman Rusa Isipatana serta terbentuknya Tiratana lengkap.',
    body: 'Hari Suci Āsāḷha Pūjā jatuh pada Minggu, 18 Juli 2027. Pada hari purnama ini Sang Buddha memutar Roda Dhamma untuk pertama kalinya kepada lima petapa, menandai lahirnya Saṅgha pertama sehingga Tiratana (Buddha, Dhamma, Saṅgha) hadir lengkap di dunia.',
  },
  {
    slug: 'awal-vassa-2027',
    title: 'Awal Vassa (Khao Phansa) 2027',
    category: 'HARI BESAR BUDDHA',
    date: '2027-07-19',
    dateLabel: 'Senin, 19 Juli 2027',
    time: 'Dimulainya Masa Vassa 3 Bulan',
    location: 'Seluruh Vihara Binaan STDI',
    image: '/images/events/awal-vassa-2027.png',
    excerpt:
      'Dimulainya masa retret musim hujan selama tiga bulan bagi para Bhikkhu untuk memperdalam latihan meditasi dan pembelajaran Dhamma-Vinaya.',
    body: 'Awal Vassa (Khao Phansa) jatuh pada Senin, 19 Juli 2027, sehari setelah Āsāḷha Pūjā. Selama tiga bulan ke depan para Bhikkhu menetap di vihara untuk memperdalam praktik batin, dan umat berkesempatan mendukung melalui persembahan kebutuhan pokok serta memperkokoh latihan sila.',
  },
  {
    slug: 'pavarana-2027',
    title: 'Pavāraṇā, Akhir Vassa (Ok Phansa) 2027',
    category: 'HARI BESAR BUDDHA',
    date: '2027-10-15',
    dateLabel: 'Jumat, 15 Oktober 2027',
    time: 'Hari Suci Purnama Akhir Vassa',
    location: 'Seluruh Vihara Binaan STDI',
    image: '/images/events/pavarana-2027.png',
    excerpt:
      'Berakhirnya masa Vassa tiga bulan yang ditandai dengan upacara Pavāraṇā di kalangan Sangha sebagai wujud keterbukaan dan kerukunan.',
    body: 'Pavāraṇā (Ok Phansa) jatuh pada Jumat, 15 Oktober 2027, menandai selesainya masa Vassa selama tiga bulan. Dalam upacara Pavāraṇā, para Bhikkhu saling mengundang nasihat demi menjaga kemurnian latihan dan keharmonisan Sangha.',
  },
  {
    slug: 'awal-kathina-2027',
    title: 'Tak Bat Devo & Awal Masa Kathina 2027',
    category: 'MASA KATHINA',
    date: '2027-10-16',
    dateLabel: 'Sabtu, 16 Oktober 2027',
    time: 'Masa Kathina: 16 Okt – 13 Nov 2027',
    location: 'Seluruh Vihara Binaan STDI',
    image: '/images/events/awal-kathina-2027.png',
    excerpt:
      'Peringatan Tak Bat Devo sekaligus dimulainya Masa Kathina selama satu bulan penuh untuk mempersembahkan jubah dan kebutuhan kepada Sangha.',
    body: 'Pada Sabtu, 16 Oktober 2027 diperingati Tak Bat Devo (turunnya Sang Buddha dari alam Tāvatiṁsa) sekaligus dimulainya Masa Kathina yang berlangsung hingga 13 November 2027. Ini merupakan kesempatan mulia bagi umat untuk berdana jubah dan kebutuhan empat syarat kepada Sangha.',
  },
  {
    slug: 'akhir-kathina-2027',
    title: 'Akhir Masa Kathina 2027',
    category: 'MASA KATHINA',
    date: '2027-11-13',
    dateLabel: 'Sabtu, 13 November 2027',
    time: 'Penutupan Masa Kathina 2027',
    location: 'Seluruh Vihara Binaan STDI',
    image: '/images/events/akhir-kathina-2027.png',
    excerpt:
      'Hari terakhir periode persembahan Kathina 2027 pada hari purnama bulan November.',
    body: 'Sabtu, 13 November 2027 merupakan hari terakhir Masa Kathina tahun 2027 (bertepatan dengan Uposatha Purnama). Semoga segala kebajikan yang telah ditumbuhkan selama masa Vassa dan Kathina membawa kedamaian serta kebahagiaan bagi semua makhluk.',
  },
];

export const sangha = [
  {
    id: 1,
    image: sanghaImg.one,
    level: "Mahathera",
    upasampada: {
      name: "Bhikkhu Wongsin Lābhiko",
      namePenahbisan: "Wongsin Lābhiko",
      tempatPenahbisan: "Wat Bunyanuson, Udonthani",
      tanggalPenahbisan: "20 May 1977",
      nameUpajjhaya: "Phrakhruprasitgananukarn",
      nameKammavacacariya: "Phrakhrusophongananurak"
    },
    pabajja: {
      namePenahbisan: "-",
      tempatPenahbisan: "Wat Bunyanuson, Udonthani",
      tanggalPenahbisan: "20 May 1977",
      nameUpajjhaya: "-"
    },
    domisili: "Vihara Vipassana Graha, Lembang - Bandung"
  },
  {
    id: 2,
    image: sanghaImg.two,
    level: "Mahathera",
    upasampada: {
      name: "Bhikkhu Weerasin Khantiko",
      namePenahbisan: "Weerasin Khantiko",
      tempatPenahbisan: "Wat Sirikamalawas - Bangkok",
      tanggalPenahbisan: "19 May 1991",
      nameUpajjhaya: "Phrakhrupramotdhammathada",
      nameKammavacacariya: "Phra Nirot Thitajotiko"
    },
    pabajja: {
      namePenahbisan: "-",
      tempatPenahbisan: "Wat Sirikamalawas - Bangkok",
      tanggalPenahbisan: "19 May 1991",
      nameUpajjhaya: "-"
    },
    domisili: "Vihara Vipassana Graha - Lembang, Bandung"
  },
  {
    id: 3,
    image: sanghaImg.three,
    level: "Mahathera",
    upasampada: {
      name: "Bhikkhu Khampun Suvaṇṇadharo",
      namePenahbisan: "Khampun Suvaṇṇadharo",
      tempatPenahbisan: "Wat Khao Sukhim, Chanthaburi",
      tanggalPenahbisan: "17 Jul 1991",
      nameUpajjhaya: "Phra Srivisuddhinayok",
      nameKammavacacariya: "Phra Khru Udomdhammakhun"
    },
    pabajja: {
      namePenahbisan: "-",
      tempatPenahbisan: "Wat Khao Sukhim, Chanthaburi",
      tanggalPenahbisan: "17 Jul 1991",
      nameUpajjhaya: "-"
    },
    domisili: "Cetiya Tiratana Parami - Jakarta Utara"
  },
  {
    id: 4,
    image: sanghaImg.four,
    level: "Mahathera",
    upasampada: {
      name: "Bhikkhu Kamsai Sumano",
      namePenahbisan: "Kamsai Sumano",
      tempatPenahbisan: "Watpa Kammawasri Sawang Daendin, Sakon Nakhon",
      tanggalPenahbisan: "28 Apr 1992",
      nameUpajjhaya: "Phrakhru Pisanpannakhun",
      nameKammavacacariya: "Phraathikanrak Kittiwanno"
    },
    pabajja: {
      namePenahbisan: "-",
      tempatPenahbisan: "Watpa Samakkiibampenphon Sawang Daendin, Sakon Nakhon",
      tanggalPenahbisan: "07 May 1984",
      nameUpajjhaya: "-"
    },
    domisili: "Vihara Buddha Metta Arama - Jakarta Pusat"
  },
  {
    id: 5,
    image: sanghaImg.five,
    level: "Mahathera",
    upasampada: {
      name: "Bhikkhu Chatchawan Iddhivijjo",
      namePenahbisan: "Chatchawan Iddhivijjo",
      tempatPenahbisan: "Wat Pa Saeng Arun",
      tanggalPenahbisan: "15 Nov 1992",
      nameUpajjhaya: "Phra Ratchaworanuwat",
      nameKammavacacariya: "Phrakhru Sriwatthanathorn"
    },
    pabajja: {
      namePenahbisan: "-",
      tempatPenahbisan: "Wat Pa Saeng Arun",
      tanggalPenahbisan: "15 Nov 1992",
      nameUpajjhaya: "-"
    },
    domisili: "Vihara Dhamma Metta Arama - Pekanbaru"
  },
  {
    id: 6,
    image: sanghaImg.six,
    level: "Mahathera",
    upasampada: {
      name: "Bhikkhu Mahā Wirat Khemacārī",
      namePenahbisan: "Mahā Wirat Khemacārī",
      tempatPenahbisan: "Wat Bodhisomphon, Udonthani",
      tanggalPenahbisan: "07 Apr 1994",
      nameUpajjhaya: "Phra Dhammabandit",
      nameKammavacacariya: "Phra Khru Sirisarasudhi"
    },
    pabajja: {
      namePenahbisan: "-",
      tempatPenahbisan: "Wat Traymit, Kalasin",
      tanggalPenahbisan: "01 Apr 1987",
      nameUpajjhaya: "-"
    },
    domisili: "Vihara Bangka Dhammaram - Bangka"
  },
  {
    id: 7,
    image: sanghaImg.seven,
    level: "Mahathera",
    upasampada: {
      name: "Bhikkhu Subin Ghosito",
      namePenahbisan: "Subin Ghosito",
      tempatPenahbisan: "Wat Ratanawanaram - Phayao",
      tanggalPenahbisan: "25 Dec 1995",
      nameUpajjhaya: "Phra Khru Bodhivisalathen",
      nameKammavacacariya: "Phra Manit Candadhammo"
    },
    pabajja: {
      namePenahbisan: "-",
      tempatPenahbisan: "Wat Ratanawanaram, Phayao",
      tanggalPenahbisan: "25 Dec 1995",
      nameUpajjhaya: "-"
    },
    domisili: "Cetiya Maha Virya Arama - Bogor"
  },
  {
    id: 8,
    image: sanghaImg.eight,
    level: "Mahathera",
    upasampada: {
      name: "Bhikkhu Thonglek Aggadhammo",
      namePenahbisan: "Thonglek Aggadhammo",
      tempatPenahbisan: "Watpa Dhammarangsri Senangkanikom, Amnatcharoen",
      tanggalPenahbisan: "16 Jul 2000",
      nameUpajjhaya: "Phrakhru Sathiddhammakhun",
      nameKammavacacariya: "Phrakhru Sirithitinan"
    },
    pabajja: {
      namePenahbisan: "-",
      tempatPenahbisan: "Watpa Dhammarangsri Senangkanikom, Amnatcharoen",
      tanggalPenahbisan: "16 Jul 2000",
      nameUpajjhaya: "-"
    },
    domisili: "Vihara Buddha Metta Arama - Jakarta Pusat"
  },
  {
    id: 9,
    image: sanghaImg.nine,
    level: "Mahathera",
    upasampada: {
      name: "Bhikkhu Prasan Tejadharo",
      namePenahbisan: "Prasan Tejadharo",
      tempatPenahbisan: "Watpa Sriudomrattanaram Nonsa-at, Udon Thani",
      tanggalPenahbisan: "16 Jul 2002",
      nameUpajjhaya: "Phrakhru Samanakitjathon",
      nameKammavacacariya: "Phrakhru Suvimolsrilajar"
    },
    pabajja: {
      namePenahbisan: "-",
      tempatPenahbisan: "Watpa Sriudomrattanaram Nonsa-at, Udon Thani",
      tanggalPenahbisan: "16 Jul 2002",
      nameUpajjhaya: "-"
    },
    domisili: "Cetiya Buddha Jaya Mangala - Kota Tangerang"
  },
  {
    id: 10,
    image: sanghaImg.ten,
    level: "Mahathera",
    upasampada: {
      name: "Bhikkhu Nu Hajjatejo",
      namePenahbisan: "Nu Hajjatejo",
      tempatPenahbisan: "Wat Khao Sukhim, Chanthaburi",
      tanggalPenahbisan: "24 Jul 2004",
      nameUpajjhaya: "Phrathep Sarasuthi",
      nameKammavacacariya: "Phra Nyanavilat"
    },
    pabajja: {
      namePenahbisan: "-",
      tempatPenahbisan: "Wat Khao Sukhim, Chanthaburi",
      tanggalPenahbisan: "23 Mar 2001",
      nameUpajjhaya: "-"
    },
    domisili: "Vihara Buddha Dhamma Thitaviriyo - Jakarta Utara"
  },
  {
    id: 11,
    image: sanghaImg.eleven,
    level: "Mahathera",
    upasampada: {
      name: "Bhikkhu Suwan Uṭṭhāno",
      namePenahbisan: "Suwan Uṭṭhāno",
      tempatPenahbisan: "Wat Sirikamalawas, Bangkok",
      tanggalPenahbisan: "05 Mar 2005",
      nameUpajjhaya: "Phrakhru Paphatsarathikhun",
      nameKammavacacariya: "Phrakhru Chotiyanprayut"
    },
    pabajja: {
      namePenahbisan: "-",
      tempatPenahbisan: "Wat Sirikamalawas, Bangkok",
      tanggalPenahbisan: "05 Mar 2005",
      nameUpajjhaya: "-"
    },
    domisili: "-"
  },
  {
    id: 12,
    image: sanghaImg.twelve,
    level: "Thera",
    upasampada: {
      name: "Bhikkhu Nāthasīlo",
      namePenahbisan: "Nāthasīlo",
      tempatPenahbisan: "Wat Thung Pho, Buriram",
      tanggalPenahbisan: "26 Nov 2006",
      nameUpajjhaya: "Phra Prasadsarakhun",
      nameKammavacacariya: "Phra Bundham Anavilo"
    },
    pabajja: {
      namePenahbisan: "-",
      tempatPenahbisan: "Wat Thungpho, Buriram",
      tanggalPenahbisan: "26 Nov 2006",
      nameUpajjhaya: "-"
    },
    domisili: "Nekkhamma Forest Meditation Centre - Sodong"
  },
  {
    id: 13,
    image: sanghaImg.thirteen,
    level: "Thera",
    upasampada: {
      name: "Bhikkhu Tawan Aggatejo",
      namePenahbisan: "Tawan Aggatejo",
      tempatPenahbisan: "Wat Srichan - Mueang Khon Kaen",
      tanggalPenahbisan: "09 Jun 2007",
      nameUpajjhaya: "Phra Rajawaranuwat",
      nameKammavacacariya: "Phra Mahasuphon Jataviro"
    },
    pabajja: {
      namePenahbisan: "-",
      tempatPenahbisan: "Wat Sriphadung Pattana Bandung, Udon Thani",
      tanggalPenahbisan: "10 Apr 1999",
      nameUpajjhaya: "Phra Khru Visitthammakhun"
    },
    domisili: "Pondok Meditasi Asri Jakasampurna - Bekasi"
  },
  {
    id: 14,
    image: sanghaImg.fifteen,
    level: "Thera",
    upasampada: {
      name: "Bhikkhu Ṭhitasaddho",
      namePenahbisan: "Ṭhitasaddho",
      tempatPenahbisan: "Wat Somanats",
      tanggalPenahbisan: "30 Mar 2008",
      nameUpajjhaya: "Phra Thitavanno",
      nameKammavacacariya: "-"
    },
    pabajja: {
      namePenahbisan: "-",
      tempatPenahbisan: "Vihara Vipassana Graha",
      tanggalPenahbisan: "-",
      nameUpajjhaya: "-"
    },
    domisili: "Buddhist Meditation Centre - Medan"
  },
  {
    id: 15,
    image: sanghaImg.fourteen,
    level: "Thera",
    upasampada: {
      name: "Bhikkhu Subhācāro",
      namePenahbisan: "Subhācāro",
      tempatPenahbisan: "Wat Sommanat, Thailand",
      tanggalPenahbisan: "30 Mar 2008",
      nameUpajjhaya: "-",
      nameKammavacacariya: "-"
    },
    pabajja: {
      namePenahbisan: "-",
      tempatPenahbisan: "Pusat Meditasi Vipassana Graha",
      tanggalPenahbisan: "08 Jul 2006",
      nameUpajjhaya: "-"
    },
    domisili: "Wisma Bhikkhu Jaya Wijaya - Temanggung"
  },
  {
    id: 16,
    image: sanghaImg.sixteen,
    level: "Thera",
    upasampada: {
      name: "Bhikkhu Kosalo",
      namePenahbisan: "Kosalo",
      tempatPenahbisan: "Wat Srikamalawat - Bangkok, Thailand",
      tanggalPenahbisan: "24 Jul 2010",
      nameUpajjhaya: "Phra Khru Jotinyanaprayut",
      nameKammavacacariya: "Phra On Si Dhammajoto"
    },
    pabajja: {
      namePenahbisan: "-",
      tempatPenahbisan: "Wat Sri Kamalawat - Bangkok, Thailand",
      tanggalPenahbisan: "24 Jul 2010",
      nameUpajjhaya: "-"
    },
    domisili: "Nekkhamma Forest Meditation Centre - Sodong,"
  },
  {
    id: 17,
    image: sanghaImg.seventeen,
    level: "Thera",
    upasampada: {
      name: "Bhikkhu Abhipuñño",
      namePenahbisan: "Abhipuñño",
      tempatPenahbisan: "Wat Ratanawanaram, Phayao",
      tanggalPenahbisan: "27 Jan 2013",
      nameUpajjhaya: "Phra Paññāphisalathen",
      nameKammavacacariya: "Phra Khamrun Tejabalo"
    },
    pabajja: {
      namePenahbisan: "Sāmaṇera Hendri",
      tempatPenahbisan: "Wat Thungpho, Buriram",
      tanggalPenahbisan: "08 Mar 2012",
      nameUpajjhaya: "Phra Prasatsarakhun"
    },
    domisili: "Vihāra Siddharta - Tangerang Selatan"
  },
  {
    id: 18,
    image: sanghaImg.eighteen,
    level: "Thera",
    upasampada: {
      name: "Bhikkhu Kittipañño",
      namePenahbisan: "Kittipañño",
      tempatPenahbisan: "Wat Ratanawanaram, Phayao",
      tanggalPenahbisan: "27 Jan 2013",
      nameUpajjhaya: "Phra Paññāphisalathen",
      nameKammavacacariya: "Phra Khamrun Tejabalo"
    },
    pabajja: {
      namePenahbisan: "-",
      tempatPenahbisan: "Wat Ratanawanaram, Phayao",
      tanggalPenahbisan: "17 Nov 2012",
      nameUpajjhaya: "-"
    },
    domisili: "Vihara Cycloop Dhamma Jaya - Sentani, Papua"
  },
  {
    id: 19,
    image: sanghaImg.nineteen,
    level: "Thera",
    upasampada: {
      name: "Bhikkhu Ṭhānuttaro",
      namePenahbisan: "Ṭhānuttaro",
      tempatPenahbisan: "Vihara Vipassana Graha, Lembang",
      tanggalPenahbisan: "11 May 2013",
      nameUpajjhaya: "Chaukun Phra Visutachan",
      nameKammavacacariya: "Chaukun"
    },
    pabajja: {
      namePenahbisan: "-",
      tempatPenahbisan: "Vihara Vipassana Graha, Lembang",
      tanggalPenahbisan: "05 May 2012",
      nameUpajjhaya: "-"
    },
    domisili: "-"
  },
  {
    id: 20,
    image: sanghaImg.twentyThree,
    level: "Thera",
    upasampada: {
      name: "Bhikkhu Ṭhānuttaro",
      namePenahbisan: "Ṭhānuttaro",
      tempatPenahbisan: "Wat Thepsirin Bangkok",
      tanggalPenahbisan: "29 Jun 2013",
      nameUpajjhaya: "Chaukun Phra Visutachan",
      nameKammavacacariya: "Chaukun"
    },
    pabajja: {
      namePenahbisan: "-",
      tempatPenahbisan: "Wat Thepsirin Bangkok",
      tanggalPenahbisan: "28 Jun 2013",
      nameUpajjhaya: "-"
    },
    domisili: "Pusdiklat Buddha Belitung - Belitung"
  },
  {
    id: 21,
    image: sanghaImg.twenty,
    level: "Thera",
    upasampada: {
      name: "Bhikkhu Atijāgaro",
      namePenahbisan: "Atijāgaro",
      tempatPenahbisan: "Wat Thepsirin Tharawat - Bangkok",
      tanggalPenahbisan: "27 Jun 2013",
      nameUpajjhaya: "Phra Dhammawaraphon",
      nameKammavacacariya: "-"
    },
    pabajja: {
      namePenahbisan: "-",
      tempatPenahbisan: "Wat Thepsirin Tharawat",
      tanggalPenahbisan: "27 Jun 2013",
      nameUpajjhaya: "-"
    },
    domisili: "Pusdiklat Sadar Indonesia - Serpong Utara"
  },
  {
    id: 22,
    image: sanghaImg.twentyOne,
    level: "Thera",
    upasampada: {
      name: "Bhikkhu Atthakovido",
      namePenahbisan: "Atthakovido",
      tempatPenahbisan: "-",
      tanggalPenahbisan: "29 Jun 2013",
      nameUpajjhaya: "-",
      nameKammavacacariya: "-"
    },
    pabajja: {
      namePenahbisan: "-",
      tempatPenahbisan: "-",
      tanggalPenahbisan: "-",
      nameUpajjhaya: "-"
    },
    domisili: "Santi Sukha Arama - Bogor"
  },
  {
    id: 23,
    image: sanghaImg.twentyTwo,
    level: "Thera",
    upasampada: {
      name: "Bhikkhu Dhammāvudho",
      namePenahbisan: "Dhammāvudho",
      tempatPenahbisan: "Wat Thepsirin Bangkok",
      tanggalPenahbisan: "29 Jun 2013",
      nameUpajjhaya: "Chaukun Phra Visutachan",
      nameKammavacacariya: "Chaukun"
    },
    pabajja: {
      namePenahbisan: "-",
      tempatPenahbisan: "Wat Thepsirin Bangkok",
      tanggalPenahbisan: "28 Jun 2013",
      nameUpajjhaya: "-"
    },
    domisili: "Cetiya Panna Sikkha - Jakarta Barat"
  },
  {
    id: 24,
    image: sanghaImg.twentyFour,
    level: "Thera",
    upasampada: {
      name: "Bhikkhu Punnawich",
      namePenahbisan: "Punnawich",
      tempatPenahbisan: "Wat Pa Sivilai - Nakhon Phanom",
      tanggalPenahbisan: "13 Jul 2013",
      nameUpajjhaya: "Phra Khru Banharadhammakowit",
      nameKammavacacariya: "Phra Khru Prathipdhammanusat"
    },
    pabajja: {
      namePenahbisan: "Sāmaṇera Punnawich",
      tempatPenahbisan: "Wat Pa Sivilai - Nakhon Phanom",
      tanggalPenahbisan: "13 Jul 2013",
      nameUpajjhaya: "Phra Khru Banharadhammakowit"
    },
    domisili: "Vihara Vipassana Graha - Lembang, Bandung"
  },
  {
    id: 25,
    image: sanghaImg.twentyFive,
    level: "Thera",
    upasampada: {
      name: "Bhikkhu Jhanananda",
      namePenahbisan: "Jhanananda",
      tempatPenahbisan: "Nirodharama Meditation Centre - Ayer Tawar, Malaysia",
      tanggalPenahbisan: "18 Aug 2013",
      nameUpajjhaya: "Sayadaw U Nandasiddhi",
      nameKammavacacariya: "Sayadaw U Pannabhinanda"
    },
    pabajja: {
      namePenahbisan: "-",
      tempatPenahbisan: "-",
      tanggalPenahbisan: "-",
      nameUpajjhaya: "-"
    },
    domisili: "Nekkhamma Forest Meditation Centre - Sodong"
  },
  {
    id: 26,
    image: sanghaImg.twentySix,
    level: "Thera",
    upasampada: {
      name: "Bhikkhu Kalyāṇadhammo",
      namePenahbisan: "Kalyāṇadhammo",
      tempatPenahbisan: "Wat Thung Pho, Buriram, Thailand",
      tanggalPenahbisan: "14 Feb 2014",
      nameUpajjhaya: "Phra Prasadsarakhun",
      nameKammavacacariya: "Phra Sunathdhammavicit"
    },
    pabajja: {
      namePenahbisan: "-",
      tempatPenahbisan: "Wat Thung Pho, Buriram, Thailand",
      tanggalPenahbisan: "14 Feb 2014",
      nameUpajjhaya: "-"
    },
    domisili: "Vihara Vipassana Graha - Lembang, Bandung"
  },
  {
    id: 27,
    image: sanghaImg.twentySeven,
    level: "Thera",
    upasampada: {
      name: "Bhikkhu Kittichai Sudhammo",
      namePenahbisan: "Kittichai Sudhammo",
      tempatPenahbisan: "Wat Sri Mongkon Neua",
      tanggalPenahbisan: "29 Apr 2014",
      nameUpajjhaya: "Phra Khru Candaravisuddhi",
      nameKammavacacariya: "Phra Khru Pannakhunathan"
    },
    pabajja: {
      namePenahbisan: "Kittichai",
      tempatPenahbisan: "Wat Sri Mongkon Neua",
      tanggalPenahbisan: "29 Apr 2014",
      nameUpajjhaya: "Phra Khru Candaravisuddhi"
    },
    domisili: "Vihara Attha Naga Vimutti"
  },
  {
    id: 28,
    image: sanghaImg.twentyEight,
    level: "Thera",
    upasampada: {
      name: "Bhikkhu Candasīlo",
      namePenahbisan: "Candasīlo",
      tempatPenahbisan: "Wat Thep Sirin Bangkok, Thailand",
      tanggalPenahbisan: "02 May 2014",
      nameUpajjhaya: "Bhikkhu Varajayo",
      nameKammavacacariya: "-"
    },
    pabajja: {
      namePenahbisan: "-",
      tempatPenahbisan: "Vihara Vipassana Graha",
      tanggalPenahbisan: "11 May 2013",
      nameUpajjhaya: "-"
    },
    domisili: "Vihara Buddha Jayanti - Bekasi"
  },
  {
    id: 29,
    image: sanghaImg.twentyNine,
    level: "Thera",
    upasampada: {
      name: "Bhikkhu Paññāvajiro",
      namePenahbisan: "Paññāvajiro",
      tempatPenahbisan: "Wat Thepsirin - Bangkok",
      tanggalPenahbisan: "02 May 2014",
      nameUpajjhaya: "Phra Dhammatraylokacan",
      nameKammavacacariya: "Phra Kittivimolmethi"
    },
    pabajja: {
      namePenahbisan: "-",
      tempatPenahbisan: "Wat Thepsirin Bangkok",
      tanggalPenahbisan: "02 May 2014",
      nameUpajjhaya: "-"
    },
    domisili: "-"
  },
  {
    id: 30,
    image: sanghaImg.thirty,
    level: "Thera",
    upasampada: {
      name: "Bhikkhu Guṇadhammo",
      namePenahbisan: "Guṇadhammo",
      tempatPenahbisan: "Wat Aranyavasi - Nong Khai",
      tanggalPenahbisan: "01 Jun 2015",
      nameUpajjhaya: "Phra Kittisarasophon",
      nameKammavacacariya: "Phra Maha Uthay Nagaseno"
    },
    pabajja: {
      namePenahbisan: "Sāmaṇera Piter",
      tempatPenahbisan: "Wat Aranyavasi - Nong Khai",
      tanggalPenahbisan: "01 Jun 2015",
      nameUpajjhaya: "Phra Kittisarasophon"
    },
    domisili: "Vihara Hutan Bhuridatta - Bangka"
  },
  {
    id: 31,
    image: sanghaImg.thirtyOne,
    level: "Thera",
    upasampada: {
      name: "Bhikkhu Vaḍḍhano",
      namePenahbisan: "Vaḍḍhano",
      tempatPenahbisan: "Watpa Thep Nimit",
      tanggalPenahbisan: "16 Apr 2016",
      nameUpajjhaya: "Luangpho Bunpien Sucarino",
      nameKammavacacariya: "Achan Lee"
    },
    pabajja: {
      namePenahbisan: "-",
      tempatPenahbisan: "Vihara Vipassana Graha - Lembang, Bandung",
      tanggalPenahbisan: "26 Dec 2014",
      nameUpajjhaya: "-"
    },
    domisili: "Nekkhamma Forest Meditation Centre - Sodong"
  },
  {
    id: 32,
    image: sanghaImg.thirtyTwo,
    level: "Thera",
    upasampada: {
      name: "Bhikkhu Abhāgamo",
      namePenahbisan: "Abhāgamo",
      tempatPenahbisan: "Vihara Vipassana Graha, Lembang",
      tanggalPenahbisan: "02 May 2016",
      nameUpajjhaya: "Luangpho Ben Kittisaro Mahathera",
      nameKammavacacariya: "Phra Maha Keattikun Bhaddako Mahathera"
    },
    pabajja: {
      namePenahbisan: "-",
      tempatPenahbisan: "Vihara Buddha Metta Arama",
      tanggalPenahbisan: "05 May 2015",
      nameUpajjhaya: "-"
    },
    domisili: "-"
  },
  {
    id: 33,
    image: sanghaImg.thirtyThree,
    level: "Majjhima",
    upasampada: {
      name: "Bhikkhu Woraphol Ratindharo",
      namePenahbisan: "Woraphol Ratindharo",
      tempatPenahbisan: "Wat Asokaram, Samut Prakan",
      tanggalPenahbisan: "03 Dec 2016",
      nameUpajjhaya: "-",
      nameKammavacacariya: "-"
    },
    pabajja: {
      namePenahbisan: "-",
      tempatPenahbisan: "Wat Asokaram, Samut Prakan",
      tanggalPenahbisan: "04 Dec 2016",
      nameUpajjhaya: "-"
    },
    domisili: "Cetiya Mahakusala Poris - Kota Tangerang"
  },
  {
    id: 34,
    image: sanghaImg.thirtyFour,
    level: "Majjhima",
    upasampada: {
      name: "Bhikkhu Vichan Pavaro",
      namePenahbisan: "Vichan Pavaro",
      tempatPenahbisan: "Wat Rakhangthong, Amnatcharoen",
      tanggalPenahbisan: "26 Dec 2016",
      nameUpajjhaya: "Phra Khru Pannaphatthanakorn",
      nameKammavacacariya: "Phra Suwit Suviro"
    },
    pabajja: {
      namePenahbisan: "-",
      tempatPenahbisan: "Wat Rakhangthong, Amnat Charoen",
      tanggalPenahbisan: "26 Dec 2016",
      nameUpajjhaya: "-"
    },
    domisili: "Vihara Buddha Metta Arama - Jakarta Pusat"
  },
  {
    id: 35,
    image: sanghaImg.thirtyFive,
    level: "Majjhima",
    upasampada: {
      name: "Bhikkhu Wongsathorn Candavaṁso",
      namePenahbisan: "Wongsathorn Candavaṁso",
      tempatPenahbisan: "Wat Khao Sukhim, Canthaburi",
      tanggalPenahbisan: "10 Feb 2017",
      nameUpajjhaya: "Phra Khru Visalasasanakit",
      nameKammavacacariya: "Phra Khru Kantaratanaphon"
    },
    pabajja: {
      namePenahbisan: "-",
      tempatPenahbisan: "Wat Khaocanthathitaviriyacan, Canthaburi",
      tanggalPenahbisan: "01 Feb 2017",
      nameUpajjhaya: "-"
    },
    domisili: "Vihara Samakkhidham - Jakarta Barat"
  },
  {
    id: 36,
    image: sanghaImg.thirtySix,
    level: "Majjhima",
    upasampada: {
      name: "Bhikkhu Natthaphong Sudhammo",
      namePenahbisan: "Natthaphong Sudhammo",
      tempatPenahbisan: "Vihara Yothapasit",
      tanggalPenahbisan: "09 May 2017",
      nameUpajjhaya: "Prakhu Sopon Dhamrangsri",
      nameKammavacacariya: "Praku Sunthon Saradham"
    },
    pabajja: {
      namePenahbisan: "-",
      tempatPenahbisan: "Vihara Yothapasit",
      tanggalPenahbisan: "09 May 2016",
      nameUpajjhaya: "-"
    },
    domisili: "Vihara Vimuttara - Jambi"
  },
  {
    id: 37,
    image: sanghaImg.thirtySeven,
    level: "Majjhima",
    upasampada: {
      name: "Bhikkhu Cittasanto",
      namePenahbisan: "Cittasanto",
      tempatPenahbisan: "Wat Sirindhon Thepratanaram, Thailand",
      tanggalPenahbisan: "09 Feb 2018",
      nameUpajjhaya: "Phra Sudhammathibodi (Bean Kittisaro)",
      nameKammavacacariya: "Phrakhru Palad Worawat (Ajarn Prasit)"
    },
    pabajja: {
      namePenahbisan: "-",
      tempatPenahbisan: "Vihara Vipassana Graha",
      tanggalPenahbisan: "02 May 2016",
      nameUpajjhaya: "-"
    },
    domisili: "Vihara Vipassana Graha - Lembang, Bandung"
  },
  {
    id: 38,
    image: sanghaImg.thirtyEight,
    level: "Majjhima",
    upasampada: {
      name: "Bhikkhu Ghosako",
      namePenahbisan: "Ghosako",
      tempatPenahbisan: "Wat Arannavivek Chiang Mai, Thailand",
      tanggalPenahbisan: "13 Apr 2018",
      nameUpajjhaya: "Phra Khru Dhammavivathanakhun",
      nameKammavacacariya: "Phra Saravut Satisampanno"
    },
    pabajja: {
      namePenahbisan: "Sāmaṇera Cahyo",
      tempatPenahbisan: "Wat Aranyavivek, Chiangmai, Thailand",
      tanggalPenahbisan: "13 Apr 2018",
      nameUpajjhaya: "Phra Khru Dhammavivathanakhun"
    },
    domisili: "-"
  },
  {
    id: 39,
    image: sanghaImg.thirtyNine,
    level: "Majjhima",
    upasampada: {
      name: "Bhikkhu Abhirato",
      namePenahbisan: "Abhirato",
      tempatPenahbisan: "Wat Palelai Buddhist Temple, Singapore",
      tanggalPenahbisan: "27 Jul 2018",
      nameUpajjhaya: "Phra Vinaidhammavithet",
      nameKammavacacariya: "Phra Khru Vinayathon Yeow Wei Ong"
    },
    pabajja: {
      namePenahbisan: "-",
      tempatPenahbisan: "Palelai Buddhist Temple, Singapore",
      tanggalPenahbisan: "27 Jul 2018",
      nameUpajjhaya: "Phra Vinaidhammavithet"
    },
    domisili: "Vihara Siddharta - Tangerang Selatan"
  },
  {
    id: 40,
    image: sanghaImg.forty,
    level: "Majjhima",
    upasampada: {
      name: "Bhikkhu Cittarakkho",
      namePenahbisan: "Cittarakkho",
      tempatPenahbisan: "Wat Kud Ruea Kham, Sakon Nakhon, Thailand",
      tanggalPenahbisan: "08 Jun 2019",
      nameUpajjhaya: "Chaokun Phra Nyanasiddhachan",
      nameKammavacacariya: "Phra Khru Samupracak"
    },
    pabajja: {
      namePenahbisan: "-",
      tempatPenahbisan: "Vihara Vipassana Graha",
      tanggalPenahbisan: "05 Apr 2017",
      nameUpajjhaya: "-"
    },
    domisili: "Vihara Vipassana Graha - Lembang, Bandung"
  },
  {
    id: 41,
    image: sanghaImg.fortyOne,
    level: "Majjhima",
    upasampada: {
      name: "Bhikkhu Saccañāṇo",
      namePenahbisan: "Saccañāṇo",
      tempatPenahbisan: "Wat Kud Ruea Kham, Sakon Nakhon, Thailand",
      tanggalPenahbisan: "08 Jun 2019",
      nameUpajjhaya: "Chaokun Phra Nyanasiddhachan",
      nameKammavacacariya: "Phra Khru Samupracak"
    },
    pabajja: {
      namePenahbisan: "-",
      tempatPenahbisan: "Vihara Vipassana Graha",
      tanggalPenahbisan: "15 Apr 2017",
      nameUpajjhaya: "-"
    },
    domisili: "Vihara Indonesia Bodhgaya - Gaya, India"
  },
  {
    id: 42,
    image: sanghaImg.fortyTwo,
    level: "Navaka",
    upasampada: {
      name: "Bhikkhu Kusalo",
      namePenahbisan: "Kusalo",
      tempatPenahbisan: "WAT THAM KLONG PHEN - NONG BUA LAMPHU",
      tanggalPenahbisan: "20 Mar 2023",
      nameUpajjhaya: "PHRA KHRU KO SON WANANURAK",
      nameKammavacacariya: "PHRA BUN THAN SIRIPUNNO"
    },
    pabajja: {
      namePenahbisan: "-",
      tempatPenahbisan: "BUDDHA METTA ARAMA",
      tanggalPenahbisan: "13 Mar 2022",
      nameUpajjhaya: "-"
    },
    domisili: "-"
  },
  {
    id: 43,
    image: sanghaImg.fortyThree,
    level: "Navaka",
    upasampada: {
      name: "Bhikkhu Chandadhammo",
      namePenahbisan: "Chandadhammo",
      tempatPenahbisan: "Wat Aranyavasi - Nong Khai",
      tanggalPenahbisan: "04 Apr 2025",
      nameUpajjhaya: "Phra Kittisarasophon",
      nameKammavacacariya: "Phra Khru Sathivarayan"
    },
    pabajja: {
      namePenahbisan: "-",
      tempatPenahbisan: "Wat Aranyavasi - Nong Khai",
      tanggalPenahbisan: "04 Apr 2025",
      nameUpajjhaya: "Phra Kittisarasophon"
    },
    domisili: "Vihara Vipassana Graha - Lembang, Bandung"
  }
];

export const viharaList = [
  {
    id: 1,
    no: 1,
    namaVihara: "Wisma Samana",
    smb: null,
    alamat:
      "Jl. Raya Uluwatu Jl. Pura Masuka Gg. Jepun, Ungasan, South Kuta, Badung Regency, Bali 80361",
    pengurus: "Winda",
    noWa: "85881269015",
    kota: "Bali",
    kepalaVihara: "YM. Bhikkhu Kamsai Sumano Mahathera",
  },
  {
    id: 2,
    no: 2,
    namaVihara: "Vihara Vipassana Graha",
    smb: null,
    alamat:
      "Jl. Kolonel Masturi No.69, Sukajaya, Kec. Lembang, Kabupaten Bandung Barat, Jawa Barat 40391",
    pengurus: null,
    noWa: null,
    kota: "Bandung",
    kepalaVihara: null,
  },
  {
    id: 3,
    no: 3,
    namaVihara: "Vihara Bangka Dhammaram",
    smb: null,
    alamat:
      "Jl. RE Martadinata No.104. RT05 RW02. Kelurahan Gedung Nasional.Kecamatan Taman Sari.Pangkalpinang. Bangka",
    pengurus: "Bapak Paulus",
    noWa: "0821-7525-2225",
    kota: "Bangka",
    kepalaVihara: "Y.M Bhikkhu Mahawirat Khemacari",
  },
  {
    id: 4,
    no: 4,
    namaVihara: "Vihara Jaya manggala",
    smb: "SMB PUNNAMANGGALA",
    alamat:
      "Dusun Sidomukti, Yosomulyo, Kec. Gambiran, Kabupaten Banyuwangi, Jawa Timur",
    pengurus: null,
    noWa: null,
    kota: "Banyuwangi",
    kepalaVihara: "YM. Bhikkhu Kalyanadhammo",
  },
  {
    id: 5,
    no: 5,
    namaVihara: "Vihara Dhamma Karuna",
    smb: "SMB DHAMMA KARUNA",
    alamat:
      "Jl. Tunggul Ametung, Dsn. Glowong, RT 03/RW 03, Desa Wringinagung, Kec. Gambiran, Kabupaten Banyuwangi, Jawa Timur",
    pengurus: "Bapak Rudiyanto",
    noWa: "0813-3592-8290",
    kota: "Banyuwangi",
    kepalaVihara: "Y.M Bhikkhu Kalyanadhammo",
  },
  {
    id: 6,
    no: 6,
    namaVihara: "Vihara Buddha Jayanti",
    smb: "SMB BUDDHA JAYANTI",
    alamat: "Pesawahan, Cluring, Kec. Cluring, Kabupaten Banyuwangi",
    pengurus: null,
    noWa: null,
    kota: "Banyuwangi",
    kepalaVihara: "YM. Bhikkhu Kalyanadhammo",
  },
  {
    id: 7,
    no: 7,
    namaVihara: "Vihara Jati Dhamma Loka",
    smb: "SMB JATI DHAMMA LOKA",
    alamat: "Kutorejo, Kalipait, Kec. Tegaldlimo, Kabupaten Banyuwangi,",
    pengurus: null,
    noWa: null,
    kota: "Banyuwangi",
    kepalaVihara: "YM. Bhikkhu Kalyanadhammo",
  },
  {
    id: 8,
    no: 8,
    namaVihara: "Pondok Meditasi Asri Jakasampurna",
    smb: null,
    alamat:
      "Assyafiiyah Gg. Bugis No.100, RT.06/RW.21, Kampung Dua, Jakasampurna, Kec. Bekasi Barat, Kota Bekasi, Jawa Barat 17145",
    pengurus: "Yenny",
    noWa: "811969109",
    kota: "Bekasi",
    kepalaVihara: "YM. Bhikkhu Tawatchai (Tawan)",
  },
  {
    id: 9,
    no: 9,
    namaVihara: "Vihara Buddha Jayanti",
    smb: null,
    alamat: "Jalan, Pusaka Rakyat, Tarumajaya, Bekasi Regency",
    pengurus: "Rasna",
    noWa: null,
    kota: "Bekasi",
    kepalaVihara: "YM. Bhikkhu Apinan",
  },
  {
    id: 10,
    no: 10,
    namaVihara: "Sikkhapana Buddha Belitung",
    smb: null,
    alamat:
      "Jl. Kenanga, RT 36 RW 08, Kelurahan Paal Satu, Tanjungpandan, Belitung Regency, Bangka Belitung",
    pengurus: "Bapak Andryanto",
    noWa: "0821-7727-8777 & 0819-7777-5900",
    kota: "Belitung",
    kepalaVihara: "Y.M Bhikkhu Dhammavudho",
  },
  {
    id: 11,
    no: 11,
    namaVihara: "Vihara Mahavirya Arama",
    smb: null,
    alamat: "Jl. Raya puncak 56-1A kp Gadog, Pandan sari, Ciawi , Bogor",
    pengurus: "Margo",
    noWa: "811898887",
    kota: "Bogor",
    kepalaVihara: "YM. Bhikkhu Subin Mahathera",
  },
  {
    id: 12,
    no: 12,
    namaVihara: "Pondok Pelangi 1 dan 2",
    smb: null,
    alamat: "Mega Mendung",
    pengurus: "Windah",
    noWa: "85881269015",
    kota: "Bogor",
    kepalaVihara: "YM. Bhikkhu Kamsai Sumano Mahathera",
  },
  {
    id: 13,
    no: 13,
    namaVihara: "Santi Sukha Arama",
    smb: null,
    alamat: "Desa Barengkok, Kecamatan Tenjo Parung Panjang Bogor",
    pengurus: "Meichi Beng",
    noWa: null,
    kota: "Bogor",
    kepalaVihara: "YM. Bhikkhu Athakovido",
  },
  {
    id: 14,
    no: 14,
    namaVihara: "Vihara Indonesia Bodhgaya",
    smb: null,
    alamat: "Sujata By Pass Road , Bodhgaya Gaya Bihar pin 823231, India",
    pengurus: "Johan",
    noWa: "87885883357",
    kota: "India",
    kepalaVihara: "YM. Bhikkhu Jok Kwi Saccananno",
  },
  {
    id: 15,
    no: 15,
    namaVihara: "Vihara Buddha Dharma Citaviriyo",
    smb: "SMB BUDDHA DHARMA CITAVIRIYO",
    alamat:
      "Komplek TOHO blok N1-N3, RT.1/RW.3, Kamal Muara, Kec. Penjaringan, Kota Jkt Utara, Daerah Khusus Ibukota Jakarta 14470",
    pengurus: "Budi",
    noWa: "816816189",
    kota: "Jakarta",
    kepalaVihara: "YM. Bhikkhu Rungdet",
  },
  {
    id: 16,
    no: 16,
    namaVihara: "Cetiya Pannasikkha",
    smb: "SMB PANNASIKKHA",
    alamat:
      "Ruko Mutiara taman palem blok A3 no 11 & 15, Cengkareng, Jakbar",
    pengurus: "Susy",
    noWa: "87881412986",
    kota: "Jakarta",
    kepalaVihara: "YM. Bhikkhu Dhammavuddho",
  },
  {
    id: 17,
    no: 17,
    namaVihara: "Vihara Samakkhidham",
    smb: "SMB SAMAKHIDHAM",
    alamat: "Jln Taman Palem Lestari, Blok C11 no.19, Cengkareng, Jakarta barat",
    pengurus: "Ibu Yani",
    noWa: "0813-2252-2573 & 0813-9839-8118",
    kota: "Jakarta",
    kepalaVihara: "YM. Bhikkhu Kamsai Sumano",
  },
  {
    id: 18,
    no: 18,
    namaVihara: "Vihara Buddha Metta Arama",
    smb: "SMB BUDDHA METTA ARAMA",
    alamat: "Jalan Terusan Lembang no D59, Menteng Jakarta Pusat",
    pengurus: "Ko Kimling",
    noWa: "82113626546",
    kota: "Jakarta",
    kepalaVihara: "YM. Bhikkhu Kamsai Sumano Mahathera",
  },
  {
    id: 19,
    no: 19,
    namaVihara: "Cetiya Tiratana Parami",
    smb: null,
    alamat:
      "Jl. Gading Kirana Utara F10 N0. 9, RT.11/RW.8, West Kelapa Gading, Kelapa Gading, North Jakarta City, Jakarta 14240",
    pengurus: "Helen",
    noWa: "817779398",
    kota: "Jakarta",
    kepalaVihara: "YM. Bhikkhu Khampun Mahathera",
  },
  {
    id: 20,
    no: 20,
    namaVihara: "Cetiya Davaravati",
    smb: null,
    alamat: "Roxy",
    pengurus: "Afu",
    noWa: "81808099833",
    kota: "Jakarta",
    kepalaVihara: "YM. Bhikkhu Kamsai Sumano Mahathera",
  },
  {
    id: 21,
    no: 21,
    namaVihara: "Vihara Vimuttara Jambi",
    smb: "SMB VIMUTTARA",
    alamat:
      "Jalan Hayam Wuruk Lorong Teratai No. 6-7 RT.035 RW.00, Kelurahan Jelutung, Kecamatan Jelutung, Jambi 36136",
    pengurus: "Widya",
    noWa: "811743595",
    kota: "Jambi",
    kepalaVihara: null,
  },
  {
    id: 22,
    no: 22,
    namaVihara: "Vihara Eka Dhamma Loka",
    smb: "SMB EKA DHAMMA LOKA",
    alamat: "Kunir Rt 03/01 Keling ,Jepara.",
    pengurus: null,
    noWa: null,
    kota: "Jepara",
    kepalaVihara: "YM. Bhikkhu Yatiko",
  },
  {
    id: 23,
    no: 23,
    namaVihara: "Vihara Giri Dhamma santi",
    smb: null,
    alamat: "Kunir, Rt 02/01 Keling ,Jepara.",
    pengurus: null,
    noWa: null,
    kota: "Jepara",
    kepalaVihara: "YM. Bhikkhu Yatiko",
  },
  {
    id: 24,
    no: 24,
    namaVihara: "Vihara Loka Dhamma Cakka 2",
    smb: null,
    alamat: "(Ds.tunahan RT.16/05 kec.keling kab Jepara Jawa tengah)",
    pengurus: null,
    noWa: null,
    kota: "Jepara",
    kepalaVihara: "YM. Bhikkhu Yatiko",
  },
  {
    id: 25,
    no: 25,
    namaVihara: "Pondok Meditasi Bhante Win Borobudur",
    smb: null,
    alamat:
      "Jl. Klangon no. 3 Rt 1 Rw 5 Dusun, Gg. Barepan, Dusun 2, Wanurejo, Borobudur, Magelang, jateng 56553",
    pengurus: "Dedy",
    noWa: "81328187778",
    kota: "Magelang",
    kepalaVihara: "YM. Bhikkhu Wongsin Labhiko Mahathera",
  },
  {
    id: 26,
    no: 26,
    namaVihara: "Vihara Dhammadipa Manado",
    smb: "SMB DHAMMADIPA MANADO",
    alamat: "Jl. sudirman no 52, kel. lawangirung, kec. wenang, kota manado",
    pengurus: "Admin Vihara",
    noWa: "0851-9066-7008",
    kota: "Manado",
    kepalaVihara: "Y.M Bhikkhu Cittasanto",
  },
  {
    id: 27,
    no: 27,
    namaVihara: "Labhiko Buddhist Centre",
    smb: null,
    alamat:
      "Jl. Aksara No.185, Bantan Tim., Kec. Medan Tembung, Kota Medan, Sumatera Utara",
    pengurus: "Bapak Hardy",
    noWa: "0811-644-141",
    kota: "Medan",
    kepalaVihara: "Y.M Phra Maha Nattapong Mahatera",
  },
  {
    id: 28,
    no: 28,
    namaVihara: "Kebun Persahabatan Puwakarta",
    smb: null,
    alamat:
      "Jl. Kapten Halim, Salam Mulya, Pd. Salam, Kabupaten Purwakarta, Jawa Barat",
    pengurus: "Winda",
    noWa: "85881269015",
    kota: "Puwakarta",
    kepalaVihara: "YM. Bhikkhu Kamsai Sumano Mahathera",
  },
  {
    id: 29,
    no: 29,
    namaVihara: "Vihara Viriya Dhamma",
    smb: "SMB VIRIYA DHAMMA",
    alamat: "semarang, getasan, sumogawe, wates",
    pengurus: null,
    noWa: null,
    kota: "Semarang",
    kepalaVihara: null,
  },
  {
    id: 30,
    no: 30,
    namaVihara: "Cetiya Dharmawidya",
    smb: null,
    alamat:
      "Jl. Iskandar Muda No. 90 , sewan Rawa Kucing ( Area Sekolah Dharma Widya )",
    pengurus: "Hendrik",
    noWa: "83898400408",
    kota: "Sewan",
    kepalaVihara: "YM. Bhikkhu Kamsai Sumano Mahathera",
  },
  {
    id: 31,
    no: 31,
    namaVihara: "Cetiya Brahmavihara",
    smb: null,
    alamat:
      "Jl. H. Moh. Radi No.90, Sodong, Tigaraksa Kec., Tangerang, Banten 15720",
    pengurus: null,
    noWa: null,
    kota: "Sodong",
    kepalaVihara: "YM. Bhikkhu Kosalo",
  },
  {
    id: 32,
    no: 32,
    namaVihara: "Cetiya Dhammadayada.",
    smb: null,
    alamat: "Kp. Nagrog, Ds. Curug Wetan No.29. Kabupaten Tangerang, 15810",
    pengurus: "Jessica",
    noWa: "82111114758",
    kota: "Tangerang",
    kepalaVihara: "YM. Bhikkhu Kamsai Sumano Mahathera",
  },
  {
    id: 33,
    no: 33,
    namaVihara: "Vihara Siddharta",
    smb: "SMB CHOTTIPANO",
    alamat:
      "Jl. Manunggal V No.22, RT.01/RW.03, Parigi Baru, Kec. Pd. Aren, Kota Tangerang Selatan, Banten",
    pengurus: "Bapak Surya Kumara",
    noWa: "0813-1672-0806 & 0877-7721-6915",
    kota: "Tangerang",
    kepalaVihara: "Y.M Bhikkhu Abhipuñño",
  },
  {
    id: 34,
    no: 34,
    namaVihara: "Cetiya Amaravati",
    smb: "SMB PATAKHANANDA",
    alamat:
      "Jln. Otista Gang Setia Simpati 1 Nomor 2 Rt. 001 / Rw. 008 Kel. Gerendeng Kec. Karawaci Tangerang",
    pengurus: "Loli Tan",
    noWa: "87780466726",
    kota: "Tangerang",
    kepalaVihara: null,
  },
  {
    id: 35,
    no: 35,
    namaVihara: "Cetiya Mahakusala Poris",
    smb: null,
    alamat: "Ruko Paradise 3 Blok B2 No.1, Tangerang",
    pengurus: "Ibu Suryana",
    noWa: "0822-999-45653 & 0877-8113-1678",
    kota: "Tangerang",
    kepalaVihara: "Y.M Bhikkhu Woraphol",
  },
  {
    id: 36,
    no: 36,
    namaVihara: "Cetiya Buddha Jaya Manggala",
    smb: null,
    alamat:
      "Jl. Gading Golf Boulevard, Ruko Crystal 1 Jl. Boulevard Raya Gading Serpong No.27, West Pakulonan, Tangerang Regency, Banten",
    pengurus: "Winarni / Cin Oi",
    noWa: "8161836821",
    kota: "Tangerang",
    kepalaVihara: "YM. Bhikkhu Prasan Mahathera",
  },
  {
    id: 37,
    no: 37,
    namaVihara: "Nekkhama Forest Meditation Centre",
    smb: null,
    alamat: "Sodong , Tigaraksa . kecamatan Tangerang Banten 15720",
    pengurus: null,
    noWa: null,
    kota: "Tangerang",
    kepalaVihara: "YM. Bhikkhu Kosalo Thera",
  },
  {
    id: 38,
    no: 38,
    namaVihara: "Vihara Sangha Metta Arama",
    smb: null,
    alamat: "Dsn cendono Ds getas",
    pengurus: "Ketua parwoto, wakil yahman",
    noWa: "085325987970",
    kota: "Temanggung",
    kepalaVihara: "YM. Bhikkhu Chandasilo",
  },
  {
    id: 39,
    no: 39,
    namaVihara: "Geblog",
    smb: null,
    alamat: "Dusun Geblok, DS. Tlogoungu, Temanggung",
    pengurus: "Suminto",
    noWa: "082137932663",
    kota: "Temanggung",
    kepalaVihara: "YM. Bhikkhu Chandasilo",
  },
  {
    id: 40,
    no: 40,
    namaVihara: "Vihara Sasana Bumi",
    smb: "SMB SASANA BUMI",
    alamat: "Dsn carikan Ds jumo",
    pengurus: "ramelan",
    noWa: "82324101140",
    kota: "Temanggung",
    kepalaVihara: "YM. Bhikkhu Chandasilo",
  },
  {
    id: 41,
    no: 41,
    namaVihara: "Vihara Dhamma viriya",
    smb: "SMB DHAMMA VIRIYA",
    alamat: "Dsn kalisat desa kalimanggis",
    pengurus: "kabul",
    noWa: "081249176656",
    kota: "Temanggung",
    kepalaVihara: "YM. Bhikkhu Chandasilo",
  },
  {
    id: 42,
    no: 42,
    namaVihara: "Vihara Buddha santi",
    smb: null,
    alamat: "Dsn ngasalan Ds getas",
    pengurus: "suradi",
    noWa: "82327902385",
    kota: "Temanggung",
    kepalaVihara: "YM. Bhikkhu Chandasilo",
  },
  {
    id: 43,
    no: 43,
    namaVihara: "Vihara Dhammalaksana",
    smb: null,
    alamat: "Dsn : Bugen Ds Geblog",
    pengurus: "Suyadi Suryaputra",
    noWa: "085292943739/ 081227131728.",
    kota: "Temanggung",
    kepalaVihara: "YM. Bhikkhu Subhacaro",
  },
  {
    id: 44,
    no: 44,
    namaVihara: "Vihara Dhamma wirya adiguna",
    smb: "SMB DHAMMA WIRYA ADIGUNA",
    alamat: "Dsn : Joho Ds Gandon",
    pengurus: "Budiyono",
    noWa: "085290663735 / 085228109511.",
    kota: "Temanggung",
    kepalaVihara: "YM. Bhikkhu Subhacaro",
  },
  {
    id: 45,
    no: 45,
    namaVihara: "Vihara Buddha Gaya",
    smb: "SMB BUDDHA GAYA",
    alamat: "Dsn batur Ds kaloran",
    pengurus: "Wariyadi",
    noWa: "83872578191",
    kota: "Temanggung",
    kepalaVihara: "YM. Bhikkhu Subhacaro",
  },
  {
    id: 46,
    no: 46,
    namaVihara: "Wisma bhikkhu jaya vijaya",
    smb: "SMB BHIKKHU JAYA VIJAYA",
    alamat: "Dsn krajan Ds kalimanggis",
    pengurus: "hadi sukanto",
    noWa: "085695279196",
    kota: "Temanggung",
    kepalaVihara: "YM. Bhikkhu Subhacaro",
  },
  {
    id: 47,
    no: 47,
    namaVihara: "Vihara Dhamma kartika",
    smb: "SMB DHAMMA ABHISAMAYA",
    alamat: "Dsn : Gembeb Ds kaloran",
    pengurus: "Jumadi",
    noWa: "085742061142",
    kota: "Temanggung",
    kepalaVihara: "YM. Bhikkhu Thitasado Thera",
  },
  {
    id: 48,
    no: 48,
    namaVihara: "Vihara Dhamma surya putra",
    smb: "SMB DHAMMA SURYA PUTRA",
    alamat: "Dsn kebon dalem Ds kemiri",
    pengurus: "siswohadicarito",
    noWa: "081390571175",
    kota: "Temanggung",
    kepalaVihara: "YM. Bhikkhu Thitasado Thera",
  },
  {
    id: 49,
    no: 49,
    namaVihara: "Vihara Dhamma gayasih",
    smb: "SMB DHAMMA GAYASIH",
    alamat: "Dsn nglarangan Ds getas",
    pengurus: "wargino/bowo",
    noWa: "082146482463/081215696669",
    kota: "Temanggung",
    kepalaVihara: "YM. Bhikkhu Thitasado Thera",
  },
  {
    id: 50,
    no: 50,
    namaVihara: "Vihara Siripiya Khanti Manggala",
    smb: null,
    alamat: "Dsn pringkudo Ds kalimanggis",
    pengurus: "Pariyanto",
    noWa: "085223570105",
    kota: "Temanggung",
    kepalaVihara: "YM. Bhikkhu Thitasado Thera",
  },
  {
    id: 51,
    no: 51,
    namaVihara: "Vihara Budhi daya",
    smb: "SMB BUDHI DAYA",
    alamat: "Dsn jlegong",
    pengurus: "suyitno",
    noWa: "081227795909",
    kota: "Temanggung",
    kepalaVihara: "YM. Bhikkhu Thitasado Thera",
  },
  {
    id: 52,
    no: 52,
    namaVihara: "Vihara viriya dhamma santi",
    smb: "SMB SAVAKA BUDDHA VIRIYA",
    alamat:
      "Jl. Selangu, Rt. 04, Dsn. Otak Lendang, Ds. Akar-akar, Kec. Bayan, Kab. Lombok Utara, Kode Pos 83354.",
    pengurus:
      "1. Romo Pandita Melti/Padipadharo. 2. Upacarika Suparman/Gandha metta 3. Upacarika Astawadi dan 4. Upacarika Metta Rosalina.",
    noWa: null,
    kota: "Lombok",
    kepalaVihara: null,
  },
  {
    id: 53,
    no: 53,
    namaVihara: "Vihara Dhammasala Metta Gotami",
    smb: "SMB METTA GOTAMI",
    alamat: "Cijantra, Pagedangan, Tangerang Regency, Banten 15336",
    pengurus: null,
    noWa: null,
    kota: "Tangerang",
    kepalaVihara: null,
  },
  {
    id: 54,
    no: 54,
    namaVihara: "Vihara Dharma Chandra Kwan Tee Bio",
    smb: null,
    alamat:
      "tegal Alur, Kec. Kalideres, Kota Jakarta Barat, Daerah Khusus Ibukota Jakarta 11820",
    pengurus: null,
    noWa: null,
    kota: "Jakarta",
    kepalaVihara: null,
  },
  {
    id: 55,
    no: 55,
    namaVihara: "Vihara Sangha Metta Arama (Bogor)",
    smb: null,
    alamat: "tonjong, Tajur Halang, Bogor Regency, West Java 16320",
    pengurus: null,
    noWa: null,
    kota: "Bogor",
    kepalaVihara: null,
  },
  {
    id: 56,
    no: 56,
    namaVihara: "Buddhist Meditation Center (BMC)",
    smb: null,
    alamat: "Komp. Asia Mega Mas Blok P No.16, Medan, Sumatera Utara",
    pengurus: null,
    noWa: null,
    kota: "Medan",
    kepalaVihara: "YM. Bhikkhu Thitasado",
  },
  {
    id: 57,
    no: 57,
    namaVihara: "Cetiya Attha Naga Vimutti",
    smb: null,
    alamat:
      "Tj. Burung, Kandang Genteng, Tj. Burung, Kec. Teluknaga, Kabupaten Tangerang, Banten 15510",
    pengurus: null,
    noWa: null,
    kota: "Tangerang",
    kepalaVihara: "YM. Bhikkhu Rungdet",
  },
  {
    id: 58,
    no: 58,
    namaVihara: "Vihara Cycloop",
    smb: null,
    alamat:
      "Jl. Youmakhe, Hinekombe, Kec. Sentani, Kabupaten Jayapura, Papua 99352",
    pengurus: null,
    noWa: null,
    kota: "Papua",
    kepalaVihara: "YM. Bhikkhu Kittipanno",
  },
  {
    id: 59,
    no: 59,
    namaVihara: "Vihara Dhamma Metta Arama",
    smb: null,
    alamat: "Jl. Karya Maju, Kelurahan Air Hitam. Pekanbaru",
    pengurus: "Bapak Budi Pujianto Tios",
    noWa: "0852-7254-1033",
    kota: "Pekanbaru",
    kepalaVihara: "Phrakhru Vinet Sasanakid Sophit",
  },
  // {
  //   id: 60,
  //   no: 20,
  //   namaVihara: "Cetiya Anathapindika",
  //   smb: "SMB KALA",
  //   alamat:
  //     "Ruko CBD Palm Blok C No.1, kel. Pegadungan, Kec. Kalideres, Jakarta Barat 11830",
  //   pengurus: "Romo Thio",
  //   noWa: "87740556558",
  //   kota: "Jakarta",
  //   kepalaVihara: "YM. Bhikkhu Abhasaro",
  // },
  {
    id: 61,
    no: 60,
    namaVihara: "Vihara Sukjai Sailendra",
    smb: null,
    alamat:
      "Jl. Ketaren by Pass No. 2, Desa Helvetia, Kec. Labuhan Deli, Kab. Deli Serdang, Sumatera Utara",
    pengurus: "Bapak Riady Lukman",
    noWa: "0812-6042-1652 & 0811-6582-588",
    kota: "Deli Serdang",
    kepalaVihara: "Phra Noppawat Pengkumsri",
  },
];
