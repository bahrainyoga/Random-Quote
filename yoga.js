const dataquote = [
    {
        motivasi: "Perubahan besar dimulai dari langkah kecil yang konsisten",
        author: "-- Bahrain Yoga --"
    },
    {
        motivasi: "Gagal itu bukan akhir, tapi awal dari cara baru untuk berhasil.",
        author: "-- Yogaa --"
    },
    {
        motivasi: "Lakukan yang terbaik hari ini, agar diri mu di masa depan berterima kasih.",
        author: "-- Bahrain --"
    },
    {
        motivasi: "Jangan takut berjalan lambat, takut lah jika kamu berhenti.",
        author: "-- Mochammad --"
    },
    {
        motivasi: "Setiap pagi adalah kesempatan baru untuk memperbaiki diri.",
        author: "-- Pratama --"
    },
    {
        motivasi: "Fokus lah pada progres, bukan pada kesempurnaan.",
        author: "-- Yogaa --"
    },
    {
        motivasi: "Kerja keras mu hari ini akan menjadi kekuatan mu di masa depan.",
        author: "-- Bahrainn --"
    },
    {
        motivasi: "Mimpi hanya akan jadi nyata jika kamu berani berjuang.",
        author: "-- Mochi --"
    },
    {
        motivasi: "Jangan tunggu motivasi datang, mulailah dengan maka motivasi akan mangikuti",
        author: "-- Bahrain Yoga --"
    },
    {
        motivasi: "Hidup bukan siapa yang tercepat, tapi siapa yang tak pernah menyerah",   
        author: "-- Bahrainn Yogaa --"
    }
]


const textquote  = document.getElementById('text-quote');
const buttonresult = document.getElementById('button-quote');
const author = document.getElementById('author');


buttonresult.addEventListener ('click', function() {
    let quoterandom = Math.floor(Math.random() * 9);
    textquote.textContent = dataquote [quoterandom].motivasi;
    author.textContent = dataquote [quoterandom].author;
})