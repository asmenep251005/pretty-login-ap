
// Fungsi Daftar
function daftar() {
    let username = document.getElementById("username").value;
    let password = document.getElementById("password").value;

    if (username === "" || password === "") {
        document.getElementById("pesan").innerHTML =
        "Username dan password harus diisi!";
        return;
    }

    localStorage.setItem("username", username);
    localStorage.setItem("password", password);

    document.getElementById("pesan").innerHTML =
    "Pendaftaran berhasil! Silakan login.";
}

// Fungsi Login
function login() {
    let username = document.getElementById("username").value;
    let password = document.getElementById("password").value;

    let user = localStorage.getItem("username");
    let pass = localStorage.getItem("password");

    if (username === user && password === pass && user !== null) {
        document.getElementById("loginBox").style.display = "none";
        document.getElementById("home").style.display = "block";

        document.getElementById("welcome").innerHTML =
        "Selamat Datang, " + username + "!";

        tampilkanFavorit();
    } else {
        document.getElementById("pesan").innerHTML =
        "Username atau password salah!";
    }
}

// Fungsi Logout
function logout() {
    document.getElementById("loginBox").style.display = "block";
    document.getElementById("home").style.display = "none";

    document.getElementById("username").value = "";
    document.getElementById("password").value = "";
}

// Fungsi Menambahkan Film Favorit
function favorit(namaFilm) {
    let daftar = JSON.parse(localStorage.getItem("favorit")) || [];

    if (!daftar.includes(namaFilm)) {
        daftar.push(namaFilm);
        localStorage.setItem("favorit", JSON.stringify(daftar));
        tampilkanFavorit();
    } else {
        alert("Film sudah ada di daftar favorit!");
    }
}

// Fungsi Menampilkan Film Favorit
function tampilkanFavorit() {
    let daftar = JSON.parse(localStorage.getItem("favorit")) || [];

    document.getElementById("daftarFavorit").innerHTML =
    daftar.length > 0 ? daftar.join(", ") :
    "Belum ada film favorit.";
}
