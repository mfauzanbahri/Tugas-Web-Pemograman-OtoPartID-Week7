import BadgeKategori from './BadgeKategori'
import { formatRupiah } from '../utils/formatRupiah'

function KartuSparepart({ sparepart, onHapus }) {
  const { id, nama, merek, kategori, kendaraan, harga, toko } = sparepart

  return (
    <article className="kartu">
      <div className="kartu-atas">
        <div>
          <h3>{nama}</h3>
          <p className="kartu-merek">{merek}</p>
        </div>
        <BadgeKategori kategori={kategori} />
      </div>

      <p className="kartu-kendaraan">Cocok untuk: {kendaraan}</p>

      <div className="kartu-harga">
        <span className="harga">{formatRupiah(harga)}</span>
        <span className="toko">{toko}</span>
      </div>

      <div className="kartu-bawah">
        <button
          type="button"
          className="tombol-hapus"
          onClick={() => onHapus(id)}
          aria-label={`Hapus ${nama} ${merek}`}
        >
          Hapus
        </button>
      </div>
    </article>
  )
}

export default KartuSparepart
