/** Helper format angka — dipakai di semua fitur. */

export const formatRupiah = (nilai: number): string =>
  'Rp' + Math.round(nilai).toLocaleString('id-ID');