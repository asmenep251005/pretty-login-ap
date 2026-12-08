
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

        tampilkanKeranjang();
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

// Menyimpan Keranjang
let keranjang = JSON.parse(localStorage.getItem("keranjang")) || [];

// Fungsi Membeli Sayuran
function beli(nama, harga) {
    let item = keranjang.find(sayur => sayur.nama === nama);

    if (item) {
        item.jumlah++;
    } else {
        keranjang.push({
            nama: nama,
            harga: harga,
            jumlah: 1
        });
    }

    localStorage.setItem("keranjang", JSON.stringify(keranjang));

    tampilkanKeranjang();
}

// Fungsi Menampilkan Keranjang
function tampilkanKeranjang() {
    let daftar = "";
    let total = 0;

    keranjang.forEach(function(item) {
        daftar += item.nama + " x " + item.jumlah +
        " = Rp" + (item.harga * item.jumlah).toLocaleString("id-ID") + "<br>";

        total += item.harga * item.jumlah;
    });

    document.getElementById("keranjang").innerHTML =
    daftar || "Keranjang masih kosong.";

    document.getElementById("total").innerHTML =
    "Total Belanja: Rp" + total.toLocaleString("id-ID");
}

// Fungsi Checkout
function checkout() {
    if (keranjang.length === 0) {
        alert("Keranjang belanja masih kosong!");
        return;
    }

    let total = 0;

    keranjang.forEach(function(item) {
        total += item.harga * item.jumlah;
    });

    document.getElementById("hasil").innerHTML =
    "Pesanan berhasil dibuat! Total pembayaran: Rp" +
    total.toLocaleString("id-ID");

    keranjang = [];

    localStorage.removeItem("keranjang");

    tampilkanKeranjang();
}
