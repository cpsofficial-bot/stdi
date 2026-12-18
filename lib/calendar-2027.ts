export type HolidayType = "national" | "cuti" | "buddhist";
export type UposathaPhase =
  | "purnama"
  | "bulan_mati"
  | "bulan_muda"
  | "bulan_tua";

export interface CalendarHoliday {
  date: string; // YYYY-MM-DD
  title: string;
  type: HolidayType;
  slug?: string; // links to /agenda/[slug] for Buddhist holy days
}

export interface CalendarUposatha {
  date: string; // YYYY-MM-DD
  phase: UposathaPhase;
  label: string;
}

export const KATHINA_PERIOD_2027 = {
  start: "2027-10-16",
  end: "2027-11-13",
};

/**
 * Hari Besar Buddha, Libur Nasional & Cuti Bersama 2027
 * (SKB 3 Menteri 2027 & Kalender Lunar Thailand พ.ศ. 2570 — tanpa acara khusus CPS)
 */
export const CALENDAR_HOLIDAYS_2027: CalendarHoliday[] = [
  // Januari
  { date: "2027-01-01", title: "Tahun Baru 2027 Masehi", type: "national" },
  {
    date: "2027-01-05",
    title: "Isra Mikraj Nabi Muhammad SAW (1448 H)",
    type: "national",
  },

  // Februari
  { date: "2027-02-05", title: "Cuti bersama Imlek", type: "cuti" },
  {
    date: "2027-02-06",
    title: "Tahun Baru Imlek 2578 Kongzili",
    type: "national",
  },
  {
    date: "2027-02-21",
    title: "Māgha Pūjā",
    type: "buddhist",
    slug: "magha-puja-2027",
  },

  // Maret
  {
    date: "2027-03-08",
    title: "Hari Suci Nyepi, Tahun Baru Saka 1949",
    type: "national",
  },
  { date: "2027-03-09", title: "Cuti bersama Idulfitri", type: "cuti" },
  { date: "2027-03-10", title: "Idulfitri 1448 H", type: "national" },
  { date: "2027-03-11", title: "Idulfitri 1448 H", type: "national" },
  { date: "2027-03-12", title: "Cuti bersama Idulfitri", type: "cuti" },
  { date: "2027-03-15", title: "Cuti bersama Idulfitri", type: "cuti" },
  {
    date: "2027-03-25",
    title: "Cuti bersama Wafat Yesus Kristus",
    type: "cuti",
  },
  { date: "2027-03-26", title: "Wafat Yesus Kristus", type: "national" },
  {
    date: "2027-03-28",
    title: "Kebangkitan Yesus Kristus (Paskah)",
    type: "national",
  },

  // Mei
  { date: "2027-05-01", title: "Hari Buruh Internasional", type: "national" },
  { date: "2027-05-06", title: "Kenaikan Yesus Kristus", type: "national" },
  { date: "2027-05-17", title: "Iduladha 1448 H", type: "national" },
  { date: "2027-05-18", title: "Cuti bersama Iduladha", type: "cuti" },
  { date: "2027-05-19", title: "Cuti bersama Waisak", type: "cuti" },
  {
    date: "2027-05-20",
    title: "Hari Raya Waisak 2571 BE",
    type: "national",
  },
  {
    date: "2027-05-20",
    title: "Waisak (Visākha Pūjā)",
    type: "buddhist",
    slug: "waisak-2027",
  },
  {
    date: "2027-05-28",
    title: "Aṭṭhamī Pūjā",
    type: "buddhist",
    slug: "atthami-puja-2027",
  },

  // Juni
  { date: "2027-06-01", title: "Hari Lahir Pancasila", type: "national" },
  { date: "2027-06-06", title: "Tahun Baru Islam 1449 H", type: "national" },

  // Juli
  {
    date: "2027-07-18",
    title: "Āsāḷha Pūjā",
    type: "buddhist",
    slug: "asalha-puja-2027",
  },
  {
    date: "2027-07-19",
    title: "Awal Vassa (Khao Phansa)",
    type: "buddhist",
    slug: "awal-vassa-2027",
  },

  // Agustus
  { date: "2027-08-15", title: "Maulid Nabi Muhammad SAW", type: "national" },
  { date: "2027-08-17", title: "Proklamasi Kemerdekaan RI", type: "national" },

  // Oktober
  {
    date: "2027-10-15",
    title: "Pavāraṇā, akhir Vassa (Ok Phansa)",
    type: "buddhist",
    slug: "pavarana-2027",
  },
  {
    date: "2027-10-16",
    title: "Tak Bat Devo, awal masa Kathina",
    type: "buddhist",
    slug: "awal-kathina-2027",
  },

  // November
  {
    date: "2027-11-13",
    title: "Akhir masa Kathina",
    type: "buddhist",
    slug: "akhir-kathina-2027",
  },

  // Desember
  { date: "2027-12-24", title: "Cuti bersama Natal", type: "cuti" },
  {
    date: "2027-12-25",
    title: "Kelahiran Yesus Kristus (Natal)",
    type: "national",
  },
  {
    date: "2027-12-26",
    title: "Isra Mikraj Nabi Muhammad SAW (1449 H)",
    type: "national",
  },
];

/**
 * Hari Uposatha 2027 menurut Kalender Lunar Thailand (พ.ศ. 2570)
 */
export const CALENDAR_UPOSATHA_2027: CalendarUposatha[] = [
  // Januari
  { date: "2027-01-01", phase: "bulan_tua", label: "8 ค่ำ (bulan tua)" },
  { date: "2027-01-07", phase: "bulan_mati", label: "bulan mati" },
  { date: "2027-01-15", phase: "bulan_muda", label: "8 ค่ำ (bulan muda)" },
  { date: "2027-01-22", phase: "purnama", label: "purnama" },
  { date: "2027-01-30", phase: "bulan_tua", label: "8 ค่ำ (bulan tua)" },

  // Februari
  { date: "2027-02-06", phase: "bulan_mati", label: "bulan mati" },
  { date: "2027-02-14", phase: "bulan_muda", label: "8 ค่ำ (bulan muda)" },
  { date: "2027-02-21", phase: "purnama", label: "purnama" },

  // Maret
  { date: "2027-03-01", phase: "bulan_tua", label: "8 ค่ำ (bulan tua)" },
  { date: "2027-03-07", phase: "bulan_mati", label: "bulan mati" },
  { date: "2027-03-15", phase: "bulan_muda", label: "8 ค่ำ (bulan muda)" },
  { date: "2027-03-22", phase: "purnama", label: "purnama" },
  { date: "2027-03-30", phase: "bulan_tua", label: "8 ค่ำ (bulan tua)" },

  // April
  { date: "2027-04-06", phase: "bulan_mati", label: "bulan mati" },
  { date: "2027-04-14", phase: "bulan_muda", label: "8 ค่ำ (bulan muda)" },
  { date: "2027-04-21", phase: "purnama", label: "purnama" },
  { date: "2027-04-29", phase: "bulan_tua", label: "8 ค่ำ (bulan tua)" },

  // Mei
  { date: "2027-05-05", phase: "bulan_mati", label: "bulan mati" },
  { date: "2027-05-13", phase: "bulan_muda", label: "8 ค่ำ (bulan muda)" },
  { date: "2027-05-20", phase: "purnama", label: "purnama" },
  { date: "2027-05-28", phase: "bulan_tua", label: "8 ค่ำ (bulan tua)" },

  // Juni
  { date: "2027-06-04", phase: "bulan_mati", label: "bulan mati" },
  { date: "2027-06-12", phase: "bulan_muda", label: "8 ค่ำ (bulan muda)" },
  { date: "2027-06-19", phase: "purnama", label: "purnama" },
  { date: "2027-06-27", phase: "bulan_tua", label: "8 ค่ำ (bulan tua)" },

  // Juli
  { date: "2027-07-03", phase: "bulan_mati", label: "bulan mati" },
  { date: "2027-07-11", phase: "bulan_muda", label: "8 ค่ำ (bulan muda)" },
  { date: "2027-07-18", phase: "purnama", label: "purnama" },
  { date: "2027-07-26", phase: "bulan_tua", label: "8 ค่ำ (bulan tua)" },

  // Agustus
  { date: "2027-08-02", phase: "bulan_mati", label: "bulan mati" },
  { date: "2027-08-10", phase: "bulan_muda", label: "8 ค่ำ (bulan muda)" },
  { date: "2027-08-17", phase: "purnama", label: "purnama" },
  { date: "2027-08-25", phase: "bulan_tua", label: "8 ค่ำ (bulan tua)" },
  { date: "2027-08-31", phase: "bulan_mati", label: "bulan mati" },

  // September
  { date: "2027-09-08", phase: "bulan_muda", label: "8 ค่ำ (bulan muda)" },
  { date: "2027-09-15", phase: "purnama", label: "purnama" },
  { date: "2027-09-23", phase: "bulan_tua", label: "8 ค่ำ (bulan tua)" },
  { date: "2027-09-30", phase: "bulan_mati", label: "bulan mati" },

  // Oktober
  { date: "2027-10-08", phase: "bulan_muda", label: "8 ค่ำ (bulan muda)" },
  { date: "2027-10-15", phase: "purnama", label: "purnama" },
  { date: "2027-10-23", phase: "bulan_tua", label: "8 ค่ำ (bulan tua)" },
  { date: "2027-10-29", phase: "bulan_mati", label: "bulan mati" },

  // November
  { date: "2027-11-06", phase: "bulan_muda", label: "8 ค่ำ (bulan muda)" },
  { date: "2027-11-13", phase: "purnama", label: "purnama" },
  { date: "2027-11-21", phase: "bulan_tua", label: "8 ค่ำ (bulan tua)" },
  { date: "2027-11-28", phase: "bulan_mati", label: "bulan mati" },

  // Desember
  { date: "2027-12-06", phase: "bulan_muda", label: "8 ค่ำ (bulan muda)" },
  { date: "2027-12-13", phase: "purnama", label: "purnama" },
  { date: "2027-12-21", phase: "bulan_tua", label: "8 ค่ำ (bulan tua)" },
  { date: "2027-12-27", phase: "bulan_mati", label: "bulan mati" },
];
