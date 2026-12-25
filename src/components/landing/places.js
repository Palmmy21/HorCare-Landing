import { ROOMS } from './rooms.js'

/* Five sample properties for the hero switch. Each unit carries its own bill
   lines, so the picture, the bill and the total always agree.
   A lit unit means the same thing everywhere: it has paid. */

const baht = (n) => '฿' + n.toLocaleString('en-US')

const dorm = ROOMS.map((r) => ({
  ...r,
  price: r.rent,
  lines: [
    ['ค่าเช่า', null, baht(r.rent)],
    ['ค่าไฟ', [r.elec, 'หน่วย'], baht(r.elecBaht)],
    ['ค่าน้ำ', [r.water, 'หน่วย'], baht(r.waterBaht)],
  ],
}))

/* Condo owners hold a few rooms in several projects; the other windows belong to someone else. */
export const TOWERS = [
  { key: 'A', name: 'คอนโดริมน้ำ', floors: 6 },
  { key: 'B', name: 'คอนโดกลางเมือง', floors: 7 },
  { key: 'C', name: 'คอนโดหน้า ม.', floors: 5 },
]
const condo = [
  // [tower, floor, column, rent, status, months left on the lease]
  ['A', 6, 1, 14500, 'paid', 9],
  ['A', 4, 2, 13000, 'paid', 5],
  ['A', 3, 3, 12500, 'late', 7],
  ['B', 7, 2, 21000, 'paid', 11],
  ['B', 6, 3, 18500, 'paid', 4],
  ['B', 4, 1, 17000, 'slip', 8],
  ['B', 2, 2, 16500, 'paid', 6],
  ['C', 5, 3, 8500, 'paid', 10],
  ['C', 4, 1, 8000, 'empty', 0],
  ['C', 2, 2, 7800, 'paid', 3],
].map(([tower, floor, col, rent, status, left]) => ({
  no: `${tower}-${floor}0${col}`,
  label: `${floor}0${col}`,
  tower,
  floor,
  col,
  status,
  price: rent,
  total: rent,
  lines: [
    ['โครงการ', null, TOWERS.find((x) => x.key === tower).name],
    ['สัญญาเหลือ (เดือน)', null, `${left}`],
    ['ค่าเช่า', null, baht(rent)],
  ],
}))

const HOUSE = { 3: 'late', 6: 'slip', 8: 'empty', 11: 'late' }
const house = Array.from({ length: 12 }, (_, i) => {
  const rent = 5500 + ((i * 3) % 4) * 500
  const water = 9 + ((i * 5) % 8)
  return {
    no: `${i + 1}`,
    status: HOUSE[i + 1] || 'paid',
    price: rent,
    total: rent + water * 20,
    lines: [
      ['ค่าเช่า', null, baht(rent)],
      ['ค่าน้ำ', [water, 'หน่วย'], baht(water * 20)],
      ['สัญญาเหลือ (เดือน)', null, `${2 + ((i * 7) % 10)}`],
    ],
  }
})

const GOODS = ['ผลไม้', 'เสื้อผ้า', 'ของทอด', 'เครื่องดื่ม', 'ต้นไม้', 'ขนมหวาน']
const STALL = { B2: 'late', B5: 'slip', C4: 'late', A6: 'empty', D1: 'late', D5: 'empty' }
const market = ['A', 'B', 'C', 'D'].flatMap((zone, z) =>
  Array.from({ length: 6 }, (_, i) => {
    const no = `${zone}${i + 1}`
    const fee = zone === 'A' ? 150 : 120
    return {
      no,
      status: STALL[no] || 'paid',
      price: fee,
      total: fee,
      lines: [
        ['ผู้ค้าขาย', null, GOODS[(i + z * 2) % GOODS.length]],
        ['โซน', null, zone],
        ['ค่าแผงวันนี้', null, baht(fee)],
      ],
    }
  }),
)

const VILLA = { 2: 'late', 6: 'slip', 7: 'empty' }
const resort = Array.from({ length: 9 }, (_, i) => {
  const rate = i < 3 ? 2400 : 1800
  const nights = 1 + ((i * 2) % 3)
  return {
    no: `${i + 1}`,
    status: VILLA[i + 1] || 'paid',
    price: rate,
    total: rate * nights,
    lines: [
      ['เข้าพัก', null, [nights, 'คืน']],
      ['ราคาต่อคืน', null, baht(rate)],
    ],
  }
})

const monthly = {
  period: 'เก็บได้แล้วเดือนนี้',
  labels: { paid: 'ชำระแล้ว', slip: 'รอตรวจสลิป', late: 'ค้างชำระ', empty: 'ห้องว่าง' },
  action: ['ส่งแจ้งเตือนทาง LINE', 'ส่งเตือนแล้ว กำลังรอผู้เช่าโอน'],
  notes: {
    paid: 'สลิปตรงยอด ลงบัญชีให้แล้ว',
    slip: 'ผู้เช่าส่งสลิปมาแล้วทาง LINE',
    late: 'เลยกำหนดชำระ 3 วัน',
  },
  vacant: 'ยังไม่มีผู้เช่า ลงประกาศห้องว่างจากระบบได้เลย ค่าเช่าเดือนละ',
}

export const PLACES = [
  {
    ...monthly,
    key: 'dorm',
    tab: 'หอพัก',
    what: 'ระบบจัดการหอพักและอพาร์ตเมนต์',
    title: ['เห็นทั้งหอ', 'รู้ทุกห้อง'],
    lead: 'จดมิเตอร์ ออกบิลทั้งตึก ส่งเข้า LINE แล้วตรวจสลิปให้ ใครจ่ายแล้ว ใครยังค้าง ดูทีเดียวรู้',
    hint: 'หอตัวอย่าง ลองกดที่ห้องไหนก็ได้',
    unit: 'ห้องเลขที่',
    count: 'ห้อง',
    units: dorm,
    start: 307,
  },
  {
    ...monthly,
    key: 'condo',
    tab: 'คอนโด',
    what: 'ระบบจัดการคอนโดปล่อยเช่า',
    title: ['เห็นทุกตึก', 'รู้ทุกห้อง'],
    lead: 'ห้องอยู่คนละโครงการก็ดูรวมกันได้ ค่าเช่า สัญญา และสลิปของทุกห้อง อยู่ในที่เดียว',
    hint: 'คอนโดตัวอย่าง ห้องที่มีเลขคือห้องของคุณ',
    name: 'ห้องของคุณใน 3 โครงการ',
    unit: 'ห้องเลขที่',
    count: 'ห้อง',
    units: condo,
    start: 'A-303',
  },
  {
    ...monthly,
    key: 'house',
    tab: 'บ้านเช่า',
    what: 'ระบบจัดการบ้านเช่า',
    title: ['เห็นทั้งซอย', 'รู้ทุกหลัง'],
    lead: 'ค่าเช่า สัญญา และงานซ่อมของทุกหลัง อยู่ในที่เดียว ส่งบิลทาง LINE ไม่ต้องเดินเก็บเอง',
    hint: 'ซอยตัวอย่าง ลองกดที่บ้านหลังไหนก็ได้',
    name: 'บ้านเช่าซอยร่มรื่น',
    unit: 'บ้านเลขที่',
    count: 'หลัง',
    labels: { ...monthly.labels, empty: 'บ้านว่าง' },
    vacant: 'ยังไม่มีผู้เช่า ลงประกาศบ้านว่างจากระบบได้เลย ค่าเช่าเดือนละ',
    units: house,
    start: '3',
  },
  {
    key: 'market',
    tab: 'ตลาด',
    what: 'ระบบจัดการตลาดและแผงค้า',
    title: ['เห็นทั้งตลาด', 'รู้ทุกแผง'],
    lead: 'ดูผังแผงทั้งตลาด เดินเก็บเงินสดหรือ QR แล้วปิดยอดได้ทุกวัน แผงไหนยังไม่จ่าย เห็นทันที',
    hint: 'ตลาดตัวอย่าง ลองกดที่แผงไหนก็ได้',
    name: 'ตลาดนัดรวยทรัพย์',
    unit: 'แผงเลขที่',
    count: 'แผง',
    period: 'เก็บได้แล้ววันนี้',
    labels: { paid: 'ชำระแล้ว', slip: 'รอตรวจสลิป', late: 'ยังไม่ได้เก็บ', empty: 'แผงว่าง' },
    action: ['บันทึกรับเงินสด', 'กำลังลงยอดวันนี้'],
    notes: {
      paid: 'ลงยอดของวันนี้ให้แล้ว',
      slip: 'ผู้ค้าสแกน QR และส่งสลิปแล้ว',
      late: 'เดินเก็บรอบเช้าแล้ว ยังไม่ได้จ่าย',
    },
    vacant: 'วันนี้แผงนี้ยังว่าง ให้เช่าต่อได้เลย ค่าแผงวันละ',
    units: market,
    start: 'C4',
  },
  {
    key: 'resort',
    tab: 'รีสอร์ต',
    what: 'ระบบจัดการรีสอร์ตและที่พักรายคืน',
    title: ['เห็นทุกหลัง', 'รู้ทุกคืน'],
    lead: 'รับจอง เช็คอิน คิดเงินตามคืน และส่งงานให้แม่บ้านหลังเช็คเอาต์ ทำต่อกันได้ในที่เดียว',
    hint: 'รีสอร์ตตัวอย่าง ลองกดที่หลังไหนก็ได้',
    name: 'Slow Living Resort',
    unit: 'วิลล่า',
    count: 'หลัง',
    period: 'รับเงินค่าจองแล้ว',
    labels: { paid: 'ชำระแล้ว', slip: 'รอตรวจสลิป', late: 'จองแล้ว รอโอน', empty: 'ว่างคืนนี้' },
    action: ['ส่ง QR ให้แขกโอน', 'ส่งแล้ว กำลังรอแขกโอน'],
    notes: {
      paid: 'พร้อมเช็คอิน ปฏิทินห้องอัปเดตแล้ว',
      slip: 'แขกส่งสลิปค่าห้องมาแล้ว',
      late: 'จองไว้แล้ว เช็คอินวันนี้',
    },
    vacant: 'คืนนี้ยังว่าง รับจองได้เลย ราคาคืนละ',
    units: resort,
    start: '2',
  },
]
