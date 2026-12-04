function suaraKlik() {
    let suara = document.getElementById("suaraKlik");
    suara.currentTime = 0;
    suara.play();
}

function suaraBenar() {
    let suara = document.getElementById("suaraBenar");
    suara.currentTime = 0;
    suara.play();
}

function suaraSalah() {
    let suara = document.getElementById("suaraSalah");
    suara.currentTime = 0;
    suara.play();
}

function mulaiBelajar() {
    document.getElementById("beranda").style.display = "none";
    document.getElementById("menu").style.display = "block";

    let musik = document.getElementById("musikBeranda");

    musik.volume = 0.4;
    musik.loop = true;

    musik.play().catch(function(error) {
        console.log("Musik belum bisa diputar:", error);
    });
}

function kembaliBeranda() {
    document.getElementById("menu").style.display = "none";
    document.getElementById("beranda").style.display = "flex";
}


function bukaMateri() {
    document.getElementById("menu").style.display = "none";
    document.getElementById("materi").style.display = "block";
}

function kembaliMenu() {
    document.getElementById("materi").style.display = "none";
    document.getElementById("menu").style.display = "block";
}


function bukaKuis() {
    document.getElementById("menu").style.display = "none";
    document.getElementById("kuis").style.display = "block";
}

let skor = 0;
let sudahMenjawab = 0;

function cekJawaban(tombol, benar) {
    let kartu = tombol.closest(".kartu-materi");

    if (kartu.dataset.dijawab === "ya") {
        return;
    }

    kartu.dataset.dijawab = "ya";
    sudahMenjawab++;

    if (benar) {
    skor++;
    tombol.style.backgroundColor = "green";
    suaraBenar();
} else {
    tombol.style.backgroundColor = "red";
    suaraSalah();
}
tombol.style.color = "white";

    if (sudahMenjawab >= 5) {
        let pesan;

        if (skor === 5) {
            pesan = "LUAR BIASA! Kamu hebat!";
        } else if (skor >= 3) {
            pesan = "BAGUS! Terus belajar ya!";
        } else {
            pesan = "JANGAN MENYERAH! Ayo belajar lagi!";
        }

        document.getElementById("hasilKuis").innerHTML =
            "<h2>Skor kamu: " + skor + " dari 5</h2>" +
            "<h3>" + pesan + "</h3>";
    }
}

function kembaliDariKuis() {
    document.getElementById("kuis").style.display = "none";
    document.getElementById("menu").style.display = "block";

    skor = 0;
    sudahMenjawab = 0;

    document.querySelectorAll("#kuis .kartu-materi").forEach(kartu => {
        kartu.dataset.dijawab = "";

        kartu.querySelectorAll("button").forEach(tombol => {
            tombol.style.backgroundColor = "";
            tombol.style.color = "";
        });
    });

    document.getElementById("hasilKuis").innerHTML = "";
}
function bukaPakaian() {
    document.getElementById("materi").style.display = "none";
    document.getElementById("pakaian").style.display = "block";
}

function kembaliMateri() {
    document.getElementById("pakaian").style.display = "none";
    document.getElementById("materi").style.display = "block";
}
function sembunyikanSemuaMateri() {
    document.getElementById("materi").style.display = "none";
    document.getElementById("pakaian").style.display = "none";
    document.getElementById("rumah").style.display = "none";
    document.getElementById("tarian").style.display = "none";
    document.getElementById("makanan").style.display = "none";
    document.getElementById("alatmusik").style.display = "none";
}

function bukaRumah() {
    sembunyikanSemuaMateri();
    document.getElementById("rumah").style.display = "block";
}

function kembaliDariRumah() {
    sembunyikanSemuaMateri();
    document.getElementById("materi").style.display = "block";
}

function bukaTarian() {
    sembunyikanSemuaMateri();
    document.getElementById("tarian").style.display = "block";
}

function kembaliDariTarian() {
    sembunyikanSemuaMateri();
    document.getElementById("materi").style.display = "block";
}

function bukaMakanan() {
    sembunyikanSemuaMateri();
    document.getElementById("makanan").style.display = "block";
}

function kembaliDariMakanan() {
    sembunyikanSemuaMateri();
    document.getElementById("materi").style.display = "block";
}

function bukaAlatMusik() {
    sembunyikanSemuaMateri();
    document.getElementById("alatmusik").style.display = "block";
}

function kembaliDariAlatMusik() {
    sembunyikanSemuaMateri();
    document.getElementById("materi").style.display = "block";
}

function kembaliDariMateri() {
    sembunyikanSemuaMateri();
    document.getElementById("materi").style.display = "block";
}
document.querySelectorAll("button").forEach(function(tombol) {
    tombol.addEventListener("click", function() {
        let suara = new Audio("audio/klik.mp3");
        suara.play();
    });
});
let musikAktif = true;

function toggleMusik() {
    let musik = document.getElementById("musikBeranda");
    let tombol = document.getElementById("tombolMusik");

    if (musik.paused) {
        musik.play();
        tombol.innerText = "♫ MATIKAN MUSIK";
    } else {
        musik.pause();
        tombol.innerText = "♫ HIDUPKAN MUSIK";
    }
}
