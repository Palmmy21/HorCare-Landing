/* The sample dormitory: four floors of eight rooms above a lobby.
   Every figure is generated here, so the building, the room bill and the
   month total always agree with each other. */
const RATE = { elec: 8, water: 20 }
const STATUS = { 204: 'late', 307: 'late', 502: 'late', 305: 'slip', 406: 'slip', 208: 'empty', 503: 'empty' }

export const ROOMS = [5, 4, 3, 2].flatMap((floor) =>
  Array.from({ length: 8 }, (_, i) => {
    const no = floor * 100 + i + 1
    const elec = 48 + ((no * 37) % 71)
    const water = 3 + ((no * 5) % 6)
    const rent = i === 0 || i === 7 ? 3800 : 3500
    return {
      no,
      floor,
      rent,
      elec,
      water,
      elecBaht: elec * RATE.elec,
      waterBaht: water * RATE.water,
      total: rent + elec * RATE.elec + water * RATE.water,
      status: STATUS[no] || 'paid',
    }
  }),
)

export const STATUS_LABEL = {
  paid: 'ชำระแล้ว',
  slip: 'รอตรวจสลิป',
  late: 'ค้างชำระ',
  empty: 'ห้องว่าง',
}
