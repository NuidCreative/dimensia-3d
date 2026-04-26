const SHAPES = {
  kubus: {
    id: 'kubus', name: 'Kubus', icon: '🧊', color: '#3b82f6',
    description: 'Kubus adalah bangun ruang tiga dimensi yang dibatasi oleh enam bidang sisi berbentuk persegi yang kongruen (sama dan sebangun). Kubus merupakan bentuk khusus dari prisma segi empat dimana semua sisinya memiliki ukuran yang sama.',
    elements: { sisi: 6, rusuk: 12, titikSudut: 8, diagonalSisi: 12, diagonalRuang: 4, bidangDiagonal: 6 },
    properties: [
      'Memiliki 6 sisi berbentuk persegi yang kongruen',
      'Memiliki 12 rusuk yang sama panjang',
      'Memiliki 8 titik sudut dengan sudut 90°',
      'Memiliki 12 diagonal sisi yang sama panjang',
      'Memiliki 4 diagonal ruang yang sama panjang',
      'Memiliki 6 bidang diagonal berbentuk persegi panjang',
      'Setiap titik sudut merupakan pertemuan 3 rusuk',
    ],
    inputs: [{ key: 's', label: 'Sisi (s)', unit: 'cm', placeholder: 'Masukkan panjang sisi' }],
    formulas: [
      { id: 'volume', name: 'Volume', formula: 'V = s³', visualType: 'solid', calculate: (v) => Math.pow(v.s, 3), unit: 'cm³', description: 'Volume kubus = sisi × sisi × sisi' },
      { id: 'luasPermukaan', name: 'Luas Permukaan', formula: 'L = 6 × s²', visualType: 'surface', calculate: (v) => 6 * Math.pow(v.s, 2), unit: 'cm²', description: 'Luas permukaan = 6 kali luas satu sisi persegi' },
      { id: 'kelilingRusuk', name: 'Keliling Rusuk', formula: 'K = 12 × s', visualType: 'wireframe', calculate: (v) => 12 * v.s, unit: 'cm', description: 'Total panjang seluruh 12 rusuk kubus' },
      { id: 'diagonalRuang', name: 'Diagonal Ruang', formula: 'd = s × √3', visualType: 'diagonal', calculate: (v) => v.s * Math.sqrt(3), unit: 'cm', description: 'Garis yang menghubungkan 2 titik sudut berhadapan melalui dalam kubus' },
      { id: 'diagonalSisi', name: 'Diagonal Sisi', formula: 'd = s × √2', visualType: 'surface', calculate: (v) => v.s * Math.sqrt(2), unit: 'cm', description: 'Garis yang menghubungkan 2 titik sudut berhadapan pada satu sisi' },
    ],
  },

  balok: {
    id: 'balok', name: 'Balok', icon: '📦', color: '#8b5cf6',
    description: 'Balok adalah bangun ruang tiga dimensi yang dibatasi oleh tiga pasang sisi berhadapan yang masing-masing kongruen dan berbentuk persegi panjang. Balok merupakan bentuk umum dari prisma segi empat.',
    elements: { sisi: 6, rusuk: 12, titikSudut: 8, diagonalSisi: 12, diagonalRuang: 4, bidangDiagonal: 6 },
    properties: [
      'Memiliki 6 sisi berbentuk persegi panjang',
      'Sisi-sisi yang berhadapan kongruen dan sejajar',
      'Memiliki 12 rusuk (4 rusuk panjang, 4 rusuk lebar, 4 rusuk tinggi)',
      'Memiliki 8 titik sudut dengan sudut 90°',
      'Memiliki 12 diagonal sisi',
      'Memiliki 4 diagonal ruang yang sama panjang',
      'Memiliki 6 bidang diagonal',
    ],
    inputs: [
      { key: 'p', label: 'Panjang (p)', unit: 'cm', placeholder: 'Masukkan panjang' },
      { key: 'l', label: 'Lebar (l)', unit: 'cm', placeholder: 'Masukkan lebar' },
      { key: 't', label: 'Tinggi (t)', unit: 'cm', placeholder: 'Masukkan tinggi' },
    ],
    formulas: [
      { id: 'volume', name: 'Volume', formula: 'V = p × l × t', visualType: 'solid', calculate: (v) => v.p * v.l * v.t, unit: 'cm³', description: 'Volume = panjang × lebar × tinggi' },
      { id: 'luasPermukaan', name: 'Luas Permukaan', formula: 'L = 2(pl + pt + lt)', visualType: 'surface', calculate: (v) => 2 * (v.p * v.l + v.p * v.t + v.l * v.t), unit: 'cm²', description: 'Jumlah luas seluruh 6 sisi balok' },
      { id: 'diagonalRuang', name: 'Diagonal Ruang', formula: 'd = √(p² + l² + t²)', visualType: 'diagonal', calculate: (v) => Math.sqrt(v.p ** 2 + v.l ** 2 + v.t ** 2), unit: 'cm', description: 'Diagonal yang menghubungkan 2 titik sudut berhadapan' },
      { id: 'kelilingRusuk', name: 'Keliling Rusuk', formula: 'K = 4(p + l + t)', visualType: 'wireframe', calculate: (v) => 4 * (v.p + v.l + v.t), unit: 'cm', description: 'Total panjang seluruh 12 rusuk balok' },
    ],
  },

  bola: {
    id: 'bola', name: 'Bola', icon: '🔮', color: '#06b6d4',
    description: 'Bola adalah bangun ruang tiga dimensi yang dibatasi oleh satu bidang lengkung. Semua titik pada permukaan bola berjarak sama terhadap titik pusat. Jarak tersebut disebut jari-jari (r).',
    elements: { sisi: '1 (lengkung)', rusuk: 0, titikSudut: 0 },
    properties: [
      'Memiliki 1 sisi berbentuk lengkung (kurva tertutup)',
      'Tidak memiliki rusuk',
      'Tidak memiliki titik sudut',
      'Memiliki titik pusat',
      'Setiap titik permukaan berjarak sama dari pusat (jari-jari)',
      'Memiliki diameter (d = 2r)',
      'Memiliki simetri putar sempurna tak hingga',
    ],
    inputs: [{ key: 'r', label: 'Jari-jari (r)', unit: 'cm', placeholder: 'Masukkan jari-jari' }],
    formulas: [
      { id: 'volume', name: 'Volume', formula: 'V = 4/3 × π × r³', visualType: 'solid', calculate: (v) => (4 / 3) * Math.PI * Math.pow(v.r, 3), unit: 'cm³', description: 'Volume bola bergantung pada jari-jari pangkat tiga' },
      { id: 'luasPermukaan', name: 'Luas Permukaan', formula: 'L = 4 × π × r²', visualType: 'surface', calculate: (v) => 4 * Math.PI * Math.pow(v.r, 2), unit: 'cm²', description: 'Luas permukaan = 4 kali luas lingkaran besar' },
      { id: 'diameter', name: 'Diameter', formula: 'd = 2 × r', visualType: 'diagonal', calculate: (v) => 2 * v.r, unit: 'cm', description: 'Diameter = 2 kali jari-jari' },
    ],
  },

  tabung: {
    id: 'tabung', name: 'Tabung', icon: '🥫', color: '#10b981',
    description: 'Tabung (silinder) adalah bangun ruang tiga dimensi yang memiliki alas dan tutup berbentuk lingkaran yang kongruen dan sejajar, serta selimut berbentuk persegi panjang yang menyelubungi sisi lengkungnya.',
    elements: { sisi: '3 (2 lingkaran + 1 selimut)', rusuk: '2 (lengkung)', titikSudut: 0 },
    properties: [
      'Memiliki 2 sisi datar berbentuk lingkaran (alas dan tutup)',
      'Memiliki 1 sisi lengkung (selimut)',
      'Memiliki 2 rusuk lengkung',
      'Tidak memiliki titik sudut',
      'Alas dan tutup kongruen dan sejajar',
      'Jika selimut dibuka menjadi persegi panjang',
      'Tinggi tegak lurus terhadap alas',
    ],
    inputs: [
      { key: 'r', label: 'Jari-jari (r)', unit: 'cm', placeholder: 'Jari-jari alas' },
      { key: 't', label: 'Tinggi (t)', unit: 'cm', placeholder: 'Tinggi tabung' },
    ],
    formulas: [
      { id: 'volume', name: 'Volume', formula: 'V = π × r² × t', visualType: 'solid', calculate: (v) => Math.PI * v.r * v.r * v.t, unit: 'cm³', description: 'Volume = luas alas (lingkaran) × tinggi' },
      { id: 'luasPermukaan', name: 'Luas Permukaan', formula: 'L = 2πr(r + t)', visualType: 'surface', calculate: (v) => 2 * Math.PI * v.r * (v.r + v.t), unit: 'cm²', description: 'Luas = 2 lingkaran + selimut' },
      { id: 'luasSelimut', name: 'Luas Selimut', formula: 'Ls = 2πrt', visualType: 'wireframe', calculate: (v) => 2 * Math.PI * v.r * v.t, unit: 'cm²', description: 'Luas selimut saja (tanpa alas dan tutup)' },
    ],
  },

  kerucut: {
    id: 'kerucut', name: 'Kerucut', icon: '🍦', color: '#f59e0b',
    description: 'Kerucut adalah bangun ruang tiga dimensi yang memiliki alas berbentuk lingkaran dan sisi selimut berbentuk bidang lengkung yang mengerucut ke satu titik puncak. Kerucut dapat dianggap sebagai limas dengan alas lingkaran.',
    elements: { sisi: '2 (1 lingkaran + 1 selimut)', rusuk: '1 (lengkung)', titikSudut: 1 },
    properties: [
      'Memiliki 1 sisi datar berbentuk lingkaran (alas)',
      'Memiliki 1 sisi lengkung (selimut)',
      'Memiliki 1 rusuk lengkung',
      'Memiliki 1 titik puncak',
      'Memiliki garis pelukis (s = √(r² + t²))',
      'Tinggi tegak lurus dari puncak ke pusat alas',
    ],
    inputs: [
      { key: 'r', label: 'Jari-jari (r)', unit: 'cm', placeholder: 'Jari-jari alas' },
      { key: 't', label: 'Tinggi (t)', unit: 'cm', placeholder: 'Tinggi kerucut' },
    ],
    formulas: [
      { id: 'volume', name: 'Volume', formula: 'V = 1/3 × π × r² × t', visualType: 'solid', calculate: (v) => (1 / 3) * Math.PI * v.r * v.r * v.t, unit: 'cm³', description: 'Volume kerucut = sepertiga volume tabung' },
      { id: 'luasPermukaan', name: 'Luas Permukaan', formula: 'L = πr(r + s)', visualType: 'surface', calculate: (v) => { const s = Math.sqrt(v.r ** 2 + v.t ** 2); return Math.PI * v.r * (v.r + s); }, unit: 'cm²', description: 'Luas = alas + selimut, dimana s = √(r² + t²)' },
      { id: 'garisPelukis', name: 'Garis Pelukis', formula: 's = √(r² + t²)', visualType: 'diagonal', calculate: (v) => Math.sqrt(v.r ** 2 + v.t ** 2), unit: 'cm', description: 'Jarak dari puncak ke tepi lingkaran alas' },
    ],
  },

  limas: {
    id: 'limas', name: 'Limas Segi Empat', icon: '🔺', color: '#ef4444',
    description: 'Limas segi empat adalah bangun ruang tiga dimensi yang memiliki alas berbentuk persegi dan empat sisi tegak berbentuk segitiga sama kaki yang bertemu di satu titik puncak.',
    elements: { sisi: 5, rusuk: 8, titikSudut: 5 },
    properties: [
      'Memiliki 1 sisi alas berbentuk persegi',
      'Memiliki 4 sisi tegak berbentuk segitiga',
      'Memiliki 8 rusuk (4 rusuk alas + 4 rusuk tegak)',
      'Memiliki 5 titik sudut (4 di alas + 1 puncak)',
      'Memiliki 1 titik puncak',
      'Tinggi limas tegak lurus dari puncak ke pusat alas',
    ],
    inputs: [
      { key: 's', label: 'Sisi alas (s)', unit: 'cm', placeholder: 'Panjang sisi alas' },
      { key: 't', label: 'Tinggi (t)', unit: 'cm', placeholder: 'Tinggi limas' },
    ],
    formulas: [
      { id: 'volume', name: 'Volume', formula: 'V = 1/3 × s² × t', visualType: 'solid', calculate: (v) => (1 / 3) * v.s * v.s * v.t, unit: 'cm³', description: 'Volume = sepertiga × luas alas × tinggi' },
      { id: 'luasPermukaan', name: 'Luas Permukaan', formula: 'L = s² + 2s√((s/2)²+t²)', visualType: 'surface', calculate: (v) => { const sl = Math.sqrt((v.s / 2) ** 2 + v.t ** 2); return v.s * v.s + 2 * v.s * sl; }, unit: 'cm²', description: 'Luas = alas persegi + 4 segitiga sisi tegak' },
    ],
  },

  prisma: {
    id: 'prisma', name: 'Prisma Segitiga', icon: '📐', color: '#ec4899',
    description: 'Prisma segitiga adalah bangun ruang tiga dimensi yang memiliki alas dan tutup berbentuk segitiga yang kongruen dan sejajar, serta tiga sisi tegak berbentuk persegi panjang.',
    elements: { sisi: 5, rusuk: 9, titikSudut: 6 },
    properties: [
      'Memiliki 2 sisi berbentuk segitiga (alas dan tutup) yang kongruen',
      'Memiliki 3 sisi tegak berbentuk persegi panjang',
      'Memiliki 9 rusuk (3 alas + 3 tutup + 3 tegak)',
      'Memiliki 6 titik sudut',
      'Alas dan tutup sejajar dan kongruen',
      'Rusuk tegak sama panjang dan sejajar',
    ],
    inputs: [
      { key: 'a', label: 'Alas segitiga (a)', unit: 'cm', placeholder: 'Panjang alas segitiga' },
      { key: 'ts', label: 'Tinggi segitiga (ts)', unit: 'cm', placeholder: 'Tinggi segitiga' },
      { key: 't', label: 'Tinggi prisma (t)', unit: 'cm', placeholder: 'Tinggi prisma' },
    ],
    formulas: [
      { id: 'volume', name: 'Volume', formula: 'V = ½ × a × ts × t', visualType: 'solid', calculate: (v) => 0.5 * v.a * v.ts * v.t, unit: 'cm³', description: 'Volume = luas alas segitiga × tinggi prisma' },
      { id: 'luasPermukaan', name: 'Luas Permukaan', formula: 'L = a×ts + keliling×t', visualType: 'surface', calculate: (v) => { const sisi = Math.sqrt((v.a / 2) ** 2 + v.ts ** 2); return v.a * v.ts + (v.a + sisi + sisi) * v.t; }, unit: 'cm²', description: 'Luas = 2 segitiga + 3 persegi panjang sisi tegak' },
    ],
  },
};

export const SHAPE_LIST = Object.values(SHAPES);
export default SHAPES;