import { useState } from 'react'
import Header from './components/Header'
import RingkasanSparepart from './components/RingkasanSparepart'
import FormTambahSparepart from './components/FormTambahSparepart'
import DaftarSparepart from './components/DaftarSparepart'
import TokoRekanan from './components/TokoRekanan'
import './App.css'

// Data awal: contoh sparepart (entitas utama: Sparepart)
const dataAwal = [
  {
    id: 1,
    nama: 'Kampas Rem Depan',
    merek: 'Aspira',
    kategori: 'Rem',
    kendaraan: 'Honda Beat, Scoopy',
    harga: 48000,
    toko: 'Bengkel Maju Jaya',
  },
  {
    id: 2,
    nama: 'Busi Standar',
    merek: 'NGK',
    kategori: 'Kelistrikan',
    kendaraan: 'Honda Beat, Vario 110',
    harga: 22000,
    toko: 'Toko Sparepart Sinar Motor',
  },
  {
    id: 3,
    nama: 'Oli Mesin Matic 0,8 Liter',
    merek: 'Federal',
    kategori: 'Oli & Cairan',
    kendaraan: 'Motor matic 110-150 cc',
    harga: 52000,
    toko: 'Agen Oli Pak Rahmat',
  },
  {
    id: 4,
    nama: 'Filter Udara',
    merek: 'Honda Genuine Parts',
    kategori: 'Filter',
    kendaraan: 'Toyota Avanza 1.3',
    harga: 85000,
    toko: 'Auto Part Center',
  },
  {
    id: 5,
    nama: 'Aki Kering GTZ5S',
    merek: 'GS Astra',
    kategori: 'Kelistrikan',
    kendaraan: 'Honda Beat, Vario, Scoopy',
    harga: 235000,
    toko: 'Toko Aki Berkah',
  },
]

function App() {
  // State utama: daftar sparepart disimpan sebagai array
  const [daftarSparepart, setDaftarSparepart] = useState(dataAwal)

  const tambahSparepart = (sparepartBaru) => {
    setDaftarSparepart((sebelumnya) => [
      { id: Date.now(), ...sparepartBaru },
      ...sebelumnya,
    ])
  }

  const hapusSparepart = (id) => {
    setDaftarSparepart((sebelumnya) => sebelumnya.filter((s) => s.id !== id))
  }

  return (
    <div className="app">
      <Header />
      <main className="konten">
        <RingkasanSparepart daftar={daftarSparepart} />
        <div className="kolom">
          <FormTambahSparepart onTambah={tambahSparepart} />
          <DaftarSparepart daftar={daftarSparepart} onHapus={hapusSparepart} />
        </div>
        <TokoRekanan />
      </main>
      <footer className="footer">
        Muhammad Fauzan Bahri · 103022400011 · SE4804 · Tugas Bab 7 Ajax dan Konsumsi API
      </footer>
    </div>
  )
}

export default App
