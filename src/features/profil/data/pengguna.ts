/**
 * Data profil pengguna — SATU sumber untuk seluruh aplikasi.
 * Dipakai oleh Beranda (avatar ringkas) dan halaman Profil supaya
 * nama, email, dan inisial avatar selalu konsisten.
 */

export const PROFIL = {
  nama: "Ma'ruf Fairuz",
  email: 'maruf.fairuz@kampus.ac.id',
  bio: 'Mahasiswa Teknologi Informasi • pencinta kuliner Nusantara. Sering cari makanan pedas dan kopi gula aren.',
  telepon: '+62 812-3456-7890',
  anggotaSejak: 'Januari 2025',
} as const;

/**
 * Inisial avatar yang dihitung dari nama, bukan ditulis manual —
 * jadi ganti `nama` di atas dan avatar di semua halaman ikut berubah.
 * "Ma'ruf Fairuz" -> "MF"
 */
export function inisial(nama: string): string {
  return nama
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((kata) => kata[0]?.toUpperCase() ?? '')
    .join('');
}

export const INISIAL_PROFIL = inisial(PROFIL.nama);
