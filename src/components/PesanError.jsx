function PesanError({ pesan, onCobaLagi }) {
  return (
    <div className="error-box" role="alert">
      <p className="error-judul">Data toko rekanan gagal dimuat</p>
      <p className="error-pesan">{pesan}</p>
      {/* Tombol ini hanya muncul saat kondisi error */}
      <button type="button" className="tombol-coba" onClick={onCobaLagi}>
        Coba Lagi
      </button>
    </div>
  )
}

export default PesanError
