import { Product, Voucher } from '../types';

export interface CategoryItem {
  id: string;
  name: string;
  iconName: string;
  image: string;
}

export const CATEGORIES: CategoryItem[] = [
  { id: 'all', name: 'ทั้งหมด', iconName: 'Grid', image: 'https://images.unsplash.com/photo-1472851294608-062f824d29cc?w=150&auto=format&fit=crop&q=80' },
  { id: 'gadgets', name: 'มือถือ & กาดเจ็ต', iconName: 'Smartphone', image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=150&auto=format&fit=crop&q=80' },
  { id: 'electronics', name: 'เครื่องใช้ไฟฟ้า', iconName: 'Tv', image: 'https://images.unsplash.com/photo-1588854337236-6889d631faa8?w=150&auto=format&fit=crop&q=80' },
  { id: 'audio', name: 'หูฟัง & ลำโพง', iconName: 'Headphones', image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=150&auto=format&fit=crop&q=80' },
  { id: 'computer', name: 'คอมพิวเตอร์ & ไอที', iconName: 'Laptop', image: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=150&auto=format&fit=crop&q=80' },
  { id: 'fashion', name: 'แฟชั่น & นาฬิกา', iconName: 'Watch', image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=150&auto=format&fit=crop&q=80' },
  { id: 'home', name: 'บ้านและสวน', iconName: 'Home', image: 'https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?w=150&auto=format&fit=crop&q=80' },
  { id: 'beauty', name: 'ความงาม & สกินแคร์', iconName: 'Sparkles', image: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=150&auto=format&fit=crop&q=80' },
];

export const VOUCHERS: Voucher[] = [
  {
    code: 'SMARTFREE',
    title: 'โค้ดส่งฟรี 0 บาท',
    description: 'ลดค่าจัดส่งสูงสุด 40 บาท เมื่อซื้อครบ 99 บาท',
    discountType: 'shipping',
    discountValue: 40,
    minSpend: 99,
    expiryDate: '31 ส.ค. 2026',
    collected: true,
  },
  {
    code: 'SMART10',
    title: 'ส่วนลด 10% สินค้าไอที',
    description: 'ลดสูงสุด 500 บาท ไม่มีขั้นต่ำ',
    discountType: 'percent',
    discountValue: 10,
    minSpend: 0,
    expiryDate: '15 ส.ค. 2026',
    collected: true,
  },
  {
    code: 'SMART200',
    title: 'คูปองเงินคืน 200 บาท',
    description: 'รับส่วนลดเงินสด 200 บาท เมื่อช้อปครบ 1,500 บาท',
    discountType: 'fixed',
    discountValue: 200,
    minSpend: 1500,
    expiryDate: '28 ส.ค. 2026',
    collected: false,
  },
  {
    code: 'NEWUSER50',
    title: 'ต้อนรับสมาชิกใหม่ ลด 50%',
    description: 'สำหรับผู้ใช้ใหม่ ลดสูงสุด 150 บาท',
    discountType: 'percent',
    discountValue: 50,
    minSpend: 0,
    expiryDate: '31 ธ.ค. 2026',
    collected: false,
  }
];

export const PRODUCTS: Product[] = [
  {
    id: 'p1',
    name: 'หูฟังบลูทูธไร้สาย ANC SmartSound Pro เสียงระดับ Studio ตัดเสียงรบกวนดีเยี่ยม',
    price: 1290,
    originalPrice: 2990,
    discountPercent: 57,
    rating: 4.9,
    reviewCount: 1280,
    soldCount: 3450,
    category: 'audio',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&auto=format&fit=crop&q=80',
    images: [
      'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1484704849700-f032a568e944?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=800&auto=format&fit=crop&q=80'
    ],
    description: 'หูฟังไร้สายบลูทูธ 5.3 มาพร้อมระบบ Active Noise Cancellation (ANC) ตัดเสียงรบกวนภายนอกได้ถึง 35dB แบตเตอรี่ใช้งานยาวนานสูงสุด 40 ชั่วโมง ชาร์จไวด้วย Type-C',
    location: 'กรุงเทพมหานคร',
    isFlashSale: true,
    flashSaleStock: 100,
    flashSaleSold: 88,
    freeShipping: true,
    tags: ['ขายดี', 'ส่งฟรี', 'การันตี'],
    specs: [
      { label: 'เวอร์ชันบลูทูธ', value: 'Bluetooth 5.3' },
      { label: 'ระยะเวลาใช้งาน', value: '40 ชั่วโมง (ร่วมกล่องชาร์จ)' },
      { label: 'การรับประกัน', value: '1 ปี ศูนย์ไทย' },
      { label: 'พอร์ตชาร์จ', value: 'USB Type-C Fast Charge' }
    ]
  },
  {
    id: 'p2',
    name: 'Smart Watch Series 9 หน้าจอ AMOLED 1.96 นิ้ว วัดอัตราการเต้นหัวใจ & ออกกำลังกาย',
    price: 990,
    originalPrice: 2490,
    discountPercent: 60,
    rating: 4.8,
    reviewCount: 940,
    soldCount: 2100,
    category: 'gadgets',
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&auto=format&fit=crop&q=80',
    images: [
      'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?w=800&auto=format&fit=crop&q=80'
    ],
    description: 'สมาร์ทวอทช์มัลติฟังก์ชัน หน้าจอสัมผัส AMOLED สีสันสดใส กันน้ำระดับ IP68 รองรับโหมดกีฬามากกว่า 100 โหมด ตรวจวัด SpO2 และการนอนหลับ 24 ชม.',
    location: 'สมุทรปราการ',
    isFlashSale: true,
    flashSaleStock: 50,
    flashSaleSold: 42,
    freeShipping: true,
    tags: ['Flash Sale', 'ส่งฟรี'],
    specs: [
      { label: 'ขนาดหน้าจอ', value: '1.96 นิ้ว HD AMOLED' },
      { label: 'การกันน้ำ', value: 'IP68 Waterproof' },
      { label: 'รองรับภาษาไทย', value: '100% ภาษาไทยสมบูรณ์' }
    ]
  },
  {
    id: 'p3',
    name: 'กล้องวงจรปิดไร้สาย Smart Security Cam 4K Wi-Fi คมชัดหมุนได้ 360 องศา ดูผ่านมือถือ',
    price: 690,
    originalPrice: 1590,
    discountPercent: 56,
    rating: 4.7,
    reviewCount: 620,
    soldCount: 1540,
    category: 'electronics',
    image: 'https://images.unsplash.com/photo-1557324232-b8917d3c3dcb?w=500&auto=format&fit=crop&q=80',
    images: [
      'https://images.unsplash.com/photo-1557324232-b8917d3c3dcb?w=800&auto=format&fit=crop&q=80'
    ],
    description: 'กล้องวงจรปิดอัจฉริยะ ดูออนไลน์ผ่านแอพมือถือฟรี ไม่เสียค่าบริการรายเดือน มีระบบอินฟราเรดถ่ายกลางคืนคมชัด ลำโพงพูดคุยโต้ตอบได้ 2 ทิศทาง',
    location: 'นนทบุรี',
    isFlashSale: true,
    flashSaleStock: 80,
    flashSaleSold: 71,
    freeShipping: true,
    tags: ['ขายดี', 'โค้ดลด'],
    specs: [
      { label: 'ความละเอียด', value: '4K Ultra HD 8MP' },
      { label: 'การเชื่อมต่อ', value: 'Wi-Fi 2.4G & 5G' }
    ]
  },
  {
    id: 'p4',
    name: 'คีย์บอร์ดกลไกไร้สาย RGB Wireless Mechanical Keyboard สวิตช์เงียบพิมพ์ฟิน',
    price: 1590,
    originalPrice: 2890,
    discountPercent: 45,
    rating: 4.9,
    reviewCount: 410,
    soldCount: 890,
    category: 'computer',
    image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=500&auto=format&fit=crop&q=80',
    images: [
      'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=800&auto=format&fit=crop&q=80'
    ],
    description: 'คีย์บอร์ดเกมมิ่ง & ทำงาน 75% Custom Mechanical Keyboard ไฟ RGB ปรับได้ 18 โหมด เชื่อมต่อ 3 ระบบ (Bluetooth, 2.4G Wireless, สาย Type-C)',
    location: 'กรุงเทพมหานคร',
    isFlashSale: false,
    freeShipping: true,
    tags: ['สินค้าใหม่', 'ส่งฟรี'],
    specs: [
      { label: 'สวิตช์', value: 'Custom Linear Quiet Switch' },
      { label: 'แบตเตอรี่', value: '4000 mAh' }
    ]
  },
  {
    id: 'p5',
    name: 'แก้วน้ำเก็บอุณหภูมิ Smart Thermo Tumbler 900ml สแตนเลส 316 เก็บความเย็นนาน 24 ชม.',
    price: 299,
    originalPrice: 690,
    discountPercent: 56,
    rating: 4.9,
    reviewCount: 3200,
    soldCount: 12500,
    category: 'home',
    image: 'https://images.unsplash.com/photo-1517256064527-09c73fc73e38?w=500&auto=format&fit=crop&q=80',
    images: [
      'https://images.unsplash.com/photo-1517256064527-09c73fc73e38?w=800&auto=format&fit=crop&q=80'
    ],
    description: 'แก้วเก็บความเย็นรุ่นยอดนิยม ผลิตจากสแตนเลสฟู้ดเกรด SUS316 ไม่เป็นสนิม ไม่ไอน้ำเกาะรอบแก้ว มีหลอดในตัวพกพาสะดวก',
    location: 'ปทุมธานี',
    isFlashSale: true,
    flashSaleStock: 200,
    flashSaleSold: 189,
    freeShipping: true,
    tags: ['ขายดีอันดับ 1', 'ส่งฟรี'],
    specs: [
      { label: 'ความจุ', value: '900 ml (30 oz)' },
      { label: 'วัสดุ', value: 'Stainless Steel 316 Food Grade' }
    ]
  },
  {
    id: 'p6',
    name: 'เซรั่มบำรุงผิวหน้าไฮยาลูรอนเข้มข้น Smart Beauty Skin Glow ช่วยผิวอิ่มน้ำกระจ่างใส',
    price: 350,
    originalPrice: 890,
    discountPercent: 60,
    rating: 4.8,
    reviewCount: 1530,
    soldCount: 4800,
    category: 'beauty',
    image: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=500&auto=format&fit=crop&q=80',
    images: [
      'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=800&auto=format&fit=crop&q=80'
    ],
    description: 'เซรั่มเนื้อบางเบาซึมไว อุดมด้วย Hyaluronic Acid 8 โมเลกุล และ Niacinamide 5% เติมความชุ่มชื้น ลดรอยดำ ฟื้นฟูเกราะป้องกันผิว',
    location: 'กรุงเทพมหานคร',
    isFlashSale: false,
    freeShipping: true,
    tags: ['ของแท้ 100%', 'รีวิวแน่น'],
    specs: [
      { label: 'ขนาดบรรจุ', value: '30 ml' },
      { label: 'สภาพผิว', value: 'เหมาะสำหรับทุกสภาพผิว' }
    ]
  },
  {
    id: 'p7',
    name: 'ลำโพงบลูทูธพกพา SmartBass Portable Speaker พลังเสียงกระหึ่ม กันน้ำ IPX7',
    price: 890,
    originalPrice: 1890,
    discountPercent: 52,
    rating: 4.8,
    reviewCount: 780,
    soldCount: 1980,
    category: 'audio',
    image: 'https://images.unsplash.com/photo-1545454675-3531b543be5d?w=500&auto=format&fit=crop&q=80',
    images: [
      'https://images.unsplash.com/photo-1545454675-3531b543be5d?w=800&auto=format&fit=crop&q=80'
    ],
    description: 'ลำโพงพกพาดีไซน์ลุยๆ เบสหนักแน่นสะใจ เบสดี เสียงเบสพุ่งไกล กันน้ำลงน้ำได้ ชาร์จ 1 ครั้งฟังยาว 15 ชั่วโมง',
    location: 'เชียงใหม่',
    isFlashSale: false,
    freeShipping: true,
    tags: ['พร้อมส่ง', 'ส่งไว'],
    specs: [
      { label: 'กำลังขับ', value: '20W RMS' },
      { label: 'ระยะบลูทูธ', value: '15 เมตร' }
    ]
  },
  {
    id: 'p8',
    name: 'ขาตั้งมือถือและไอแพดปรับระดับได้อลูมิเนียมพรีเมียม หมุนได้ 360 องศา พับเก็บง่าย',
    price: 199,
    originalPrice: 450,
    discountPercent: 55,
    rating: 4.9,
    reviewCount: 2400,
    soldCount: 8900,
    category: 'gadgets',
    image: 'https://images.unsplash.com/photo-1586105251261-72a756497a11?w=500&auto=format&fit=crop&q=80',
    images: [
      'https://images.unsplash.com/photo-1586105251261-72a756497a11?w=800&auto=format&fit=crop&q=80'
    ],
    description: 'แท่นวางแท็บเล็ตและมือถือวัสดุอลูมิเนียมอัลลอยด์ แข็งแรง ไม่สั่นไหว ปรับความสูงและองศาการมองได้อย่างอิสระ',
    location: 'กรุงเทพมหานคร',
    isFlashSale: false,
    freeShipping: true,
    tags: ['ราคาสุดคุ้ม'],
    specs: [
      { label: 'รองรับขนาดหน้าจอ', value: '4.7 - 12.9 นิ้ว' }
    ]
  }
];

export const GRACE_USER = {
  fullName: 'คุณเกรช (Grace)',
  email: 'grace@smartshop.th',
  phone: '0898765432',
  coins: 500,
  addresses: [
    '456/78 อาคารซีพีทาวเวอร์ ถนนสีลม แขวงสีลม เขตบางรัก กรุงเทพมหานคร 10500',
    '99/12 คอนโดไอดีโอ ถนนพญาไท เขตราชเทวี กรุงเทพมหานคร 10400'
  ]
};

export const INITIAL_USER = {
  fullName: 'สมชาย ใจดี',
  email: 'somchai.j@smartshop.th',
  phone: '0812345678',
  coins: 250,
  addresses: [
    '123/45 ถนนสุขุมวิท แขวงคลองเตย เขตคลองเตย กรุงเทพมหานคร 10110',
    '88/9 หมู่ 2 ต.บางแก้ว อ.บางพลี จ.สมุทรปราการ 10540'
  ]
};

export const DEMO_USERS = [GRACE_USER, INITIAL_USER];
