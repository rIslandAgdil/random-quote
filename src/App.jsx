import { useState } from "react";
import { FaQuoteLeft } from "react-icons/fa";
import { Twitter, Instagram } from "lucide-react";

function App() {
  // Simpan nilai heksadesimal di state
  const [color, setColor] = useState(generateRandomHexColor());
  const [quote, setQuote] = useState(generateRandomQuote());
  const [opacity, setOpacity] = useState(1);

  const handleClick = () => {
    // Perbarui state dengan warna dan quote baru
    setColor(generateRandomHexColor());

    // 1. **Mulai Transisi Keluar:** Atur opacity ke 0
    setOpacity(0.0);

    // 2. **Jalankan Fungsi Utama Setelah Jeda Singkat (misal 500ms)**
    // Jeda ini harus sama atau lebih lama dari durasi transisi CSS.
    const delayInMilliseconds = 500;

    setTimeout(() => {
      // **A. Perbarui Konten (jika ada)**
      // Lakukan perubahan data/konten saat teks tidak terlihat (opacity 0)
      setQuote(generateRandomQuote());

      // **B. Transisi Masuk:** Kembalikan opacity ke 1
      setOpacity(1.0);
    }, delayInMilliseconds);
  };

  // Objek style yang dinamis
  const dynamicStyleBackground = {
    backgroundColor: color,
    transition: "background-color 1.5s ease", // Tambahkan transisi halus
  };

  const dynamicStyleText = {
    color: color,
    transition: "color 1.5s ease", // Tambahkan transisi halus
  };

  return (
    // Terapkan style menggunakan Inline Styles (style={...})
    <main
      className="w-full h-dvh flex items-center justify-center"
      style={dynamicStyleBackground}
    >
      <div
        className="w-[40%] min-w-md bg-white rounded p-10 shadow-2xl font-raleway"
        id="quote-box"
      >
        <div
          style={{ opacity: opacity, transition: "opacity .5s ease-in-out" }}
        >
          <h1
            className="text-3xl text-center "
            id="text"
            style={dynamicStyleText}
          >
            <FaQuoteLeft size={25} className="inline-block mr-2 -mt-2" />
            {quote.text}
          </h1>
          <p
            style={dynamicStyleText}
            className="font-light text-lg text-right mt-4 mb-6"
            id="author"
          >
            - {quote.author}
          </p>
        </div>
        <div className="flex justify-between items-center text-white mt-4">
          <div className="flex gap-3">
            {/* Terapkan warna heksadesimal ke warna ikon (stroke) */}
            <a
              href={`https://twitter.com/intent/tweet?hashtags=quotes&related=risland&text="${quote.text}" ${quote.author}`}
              target="_blank"
              rel="noopener noreferrer"
              id="tweet-quote"
            >
              <Twitter
                size={40}
                style={dynamicStyleBackground}
                className="icon"
              />
            </a>
            <Instagram
              size={40}
              style={dynamicStyleBackground}
              className="icon"
            />
          </div>
          {/* Terapkan warna heksadesimal ke tombol */}
          <button
            style={dynamicStyleBackground}
            className="px-4 py-2 rounded transition hover:cursor-pointer text-sm font-medium"
            onClick={handleClick}
            id="new-quote"
          >
            New Quote
          </button>
        </div>
      </div>
    </main>
  );
}

export default App;

const generateRandomHexColor = () => {
  // 1. Math.random().toString(16) menghasilkan heksadesimal.
  // 2. slice(2) menghilangkan '0.' dari awal (misal: 0.abcdef -> abcdef).
  // 3. PadEnd(6, 0) menambahkan nol di akhir jika heksanya kurang dari 6 digit.
  // 4. Mengambil 6 karakter pertama dan menambahkan '#'
  return "#" + Math.random().toString(16).slice(2, 8).padEnd(6, 0);
};

/**
 * Fungsi untuk menghasilkan satu kutipan acak (text dan author)
 * dari daftar kutipan yang tersedia.
 */
function generateRandomQuote() {
  // 1. Sumber Data Kutipan
  const quotes = [
    {
      text: "Satu-satunya cara untuk melakukan pekerjaan hebat adalah mencintai apa yang Anda lakukan.",
      author: "Steve Jobs",
    },
    {
      text: "Kesuksesan bukanlah final, kegagalan tidak fatal: keberanian untuk melanjutkanlah yang terpenting.",
      author: "Winston Churchill",
    },
    {
      text: "Jadilah perubahan yang ingin Anda lihat di dunia.",
      author: "Mahatma Gandhi",
    },
    {
      text: "Hidup itu seperti mengendarai sepeda. Untuk menjaga keseimbangan, Anda harus terus bergerak.",
      author: "Albert Einstein",
    },
    {
      text: "Waktu Anda terbatas, jadi jangan sia-siakan dengan menjalani hidup orang lain.",
      author: "Steve Jobs",
    },
  ];

  // 2. Logika Pemilihan Acak
  // a. Menghasilkan indeks acak
  // Math.random() menghasilkan angka antara 0 (inklusif) dan 1 (eksklusif)
  // Math.floor() memastikan kita mendapatkan bilangan bulat yang valid
  const randomIndex = Math.floor(Math.random() * quotes.length);

  // b. Mengambil kutipan pada indeks acak tersebut
  const randomQuote = quotes[randomIndex];

  // 3. Mengembalikan kutipan (berupa objek)
  return randomQuote;
}
