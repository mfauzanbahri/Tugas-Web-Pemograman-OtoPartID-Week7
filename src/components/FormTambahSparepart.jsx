import { useState } from 'react'

const formAwal = {
  nama: '',
  merek: '',
  kategori: 'Mesin',
  kendaraan: '',
  harga: '',
  toko: '',
}

function FormTambahSparepart({ onTambah }) {
  // Controlled component: nilai input dikontrol oleh state
  const [form, setForm] = useState(formAwal)
  const [pesanError, setPesanError] = useState('')

  const ubahInput = (e) => {
    const { name, value } = e.target
    setForm((sebelumnya) => ({ ...sebelumnya, [name]: value }))
  }

  const kirimForm = (e) => {
    e.preventDefault()

    if (
      !form.nama.trim() ||
      !form.merek.trim() ||
      !form.kendaraan.trim() ||
      !form.toko.trim()
    ) {
      setPesanError('Nama, merek, kendaraan, dan toko wajib diisi.')
      return
    }

    if (Number(form.harga) <= 0) {
      setPesanError('Harga harus lebih dari 0.')
      return
    }

    onTambah({
      nama: form.nama.trim(),
      merek: form.merek.trim(),
      kategori: form.kategori,
      kendaraan: form.kendaraan.trim(),
      harga: Number(form.harga),
      toko: form.toko.trim(),
    })
    setForm(formAwal)
    setPesanError('')
  }

  return (
    <form className="form" onSubmit={kirimForm}>
      <h2>Tambah sparepart</h2>

      <label>
        Nama sparepart
        <input
          type="text"
          name="nama"
          value={form.nama}
          onChange={ubahInput}
          placeholder="Contoh: Kampas Rem Belakang"
        />
      </label>

      <label>
        Merek
        <input
          type="text"
          name="merek"
          value={form.merek}
          onChange={ubahInput}
          placeholder="Contoh: Federal"
        />
      </label>

      <label>
        Kategori
        <select name="kategori" value={form.kategori} onChange={ubahInput}>
          <option value="Mesin">Mesin</option>
          <option value="Rem">Rem</option>
          <option value="Kelistrikan">Kelistrikan</option>
          <option value="Oli & Cairan">Oli &amp; Cairan</option>
          <option value="Filter">Filter</option>
          <option value="Ban & Velg">Ban &amp; Velg</option>
          <option value="Lainnya">Lainnya</option>
        </select>
      </label>

      <label>
        Kendaraan yang cocok
        <input
          type="text"
          name="kendaraan"
          value={form.kendaraan}
          onChange={ubahInput}
          placeholder="Contoh: Yamaha NMAX"
        />
      </label>

      <label>
        Harga (Rp)
        <input
          type="number"
          name="harga"
          min="0"
          value={form.harga}
          onChange={ubahInput}
          placeholder="Contoh: 75000"
        />
      </label>

      <label>
        Nama toko
        <input
          type="text"
          name="toko"
          value={form.toko}
          onChange={ubahInput}
          placeholder="Contoh: Toko Motor Sejahtera"
        />
      </label>

      {pesanError && (
        <p className="form-error" role="alert">
          {pesanError}
        </p>
      )}

      <button type="submit" className="tombol-tambah">
        Tambah
      </button>
    </form>
  )
}

export default FormTambahSparepart
