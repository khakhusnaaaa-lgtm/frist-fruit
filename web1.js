document.addEventListener("DOMContentLoaded", function () {

    // =========================
    // PILIHAN UKURAN KAOS
    // =========================
    const sizeButtons = document.querySelectorAll(".size-btn");
    let selectedSize = "";

    sizeButtons.forEach(function (button) {
        button.addEventListener("click", function () {

            sizeButtons.forEach(function (btn) {
                btn.classList.remove("active");
            });

            button.classList.add("active");
            selectedSize = button.textContent.trim();
        });
    });

    // =========================
    // DATA PRODUK MERCH
    // =========================
    const productName = "Kaos The FirstFruit - Putih";
    const productPrice = 189000;
    const whatsappNumber = "62882006124080";

    // =========================
    // PESAN KAOS LANGSUNG
    // =========================
    const orderButton = document.querySelector(".merch-order-btn");

    if (orderButton) {
        orderButton.addEventListener("click", function (event) {
            event.preventDefault();

            if (selectedSize === "") {
                alert("Silakan pilih ukuran kaos terlebih dahulu!");
                return;
            }

            const message =
                "Halo, saya ingin memesan:\n\n" +
                "Produk: " + productName + "\n" +
                "Harga: Rp 189.000\n" +
                "Ukuran: " + selectedSize + "\n\n" +
                "Apakah produk ini masih tersedia?";

            const whatsappURL =
                "https://wa.me/" +
                whatsappNumber +
                "?text=" +
                encodeURIComponent(message);

            window.open(whatsappURL, "_blank");
        });
    }

    // =========================
    // KERANJANG ALBUM
    // =========================
    const albumButtons = document.querySelectorAll(".cart-btn");
    let keranjangAlbum = [];

    albumButtons.forEach(function (button) {
        button.addEventListener("click", function (event) {
            event.preventDefault();

            const namaAlbum = button.dataset.album;
            const hargaAlbum = Number(button.dataset.price);

            const albumAda = keranjangAlbum.find(function (album) {
                return album.nama === namaAlbum;
            });

            if (albumAda) {
                albumAda.jumlah++;
            } else {
                keranjangAlbum.push({
                    nama: namaAlbum,
                    harga: hargaAlbum,
                    jumlah: 1
                });
            }

            alert(namaAlbum + " berhasil ditambahkan ke keranjang!");
        });
    });

    // =========================
    // PESAN SEMUA VIA WHATSAPP
    // =========================
    const tombolCheckout = document.getElementById("pesanWa");

    if (tombolCheckout) {
        tombolCheckout.addEventListener("click", function (event) {
            event.preventDefault();

            if (keranjangAlbum.length === 0 && selectedSize === "") {
                alert("Silakan pilih album atau ukuran kaos terlebih dahulu!");
                return;
            }

            let message = "Halo, saya ingin memesan:\n\n";
            let totalHarga = 0;

            // PESANAN ALBUM
            if (keranjangAlbum.length > 0) {
                message += "ALBUM:\n";

                keranjangAlbum.forEach(function (album, index) {
                    const subtotal = album.harga * album.jumlah;
                    totalHarga += subtotal;

                    message +=
                        (index + 1) + ". " + album.nama + "\n" +
                        "Jumlah: " + album.jumlah + "\n" +
                        "Harga: Rp " + album.harga.toLocaleString("id-ID") + "\n" +
                        "Subtotal: Rp " + subtotal.toLocaleString("id-ID") + "\n\n";
                });
            }

            // PESANAN KAOS
            if (selectedSize !== "") {
                message += "MERCH:\n";
                message += "Produk: " + productName + "\n";
                message += "Harga: Rp 189.000\n";
                message += "Ukuran: " + selectedSize + "\n\n";

                totalHarga += productPrice;
            }

            // TOTAL HARGA
            message +=
                "Total pesanan: Rp " +
                totalHarga.toLocaleString("id-ID") +
                "\n\nMohon konfirmasi pesanan saya. Terima kasih!";

            // LINK WHATSAPP
            const whatsappURL =
                "https://wa.me/" +
                whatsappNumber +
                "?text=" +
                encodeURIComponent(message);

            window.open(whatsappURL, "_blank");
        });
    }

});