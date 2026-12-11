/* 1. DATA WARNA PRODUK*/

const COLORS = {
    "Hitam": "#3a343b",
    "Broken White": "#eee8dc",
    "Khaki": "#b39a74",
    "Pink": "#e7b5c1",
    "Cream": "#ecdcc6",
    "Taupe": "#a18c7b",
    "Brown": "#8a6a58",
    "Caramel": "#bd895c",
    "Abu-abu": "#999999"
};


/* 2. DATA PRODUK */

const products = [

    {
        id: 1,
        name: "Élora Tote",
        cat: "Tote",
        price: 359000,
        sku: "TN-001",
        cl: ["Broken White", "Khaki", "Pink"],
        img: [
            "images/tote bag broken white.png",
            "images/tote bag khaki.png",
            "images/tote bag pink.png"
        ],
        desc: "Tas tote elegan dengan warna Broken White, Khaki, Pink , pegangan anyaman, dan aksen scarf yang memberikan sentuhan feminin dan mewah."
    },

    {
        id: 2,
        name: "Ciela Tote",
        cat: "Tote",
        price: 259000,
        sku: "TN-002",
        cl: ["Caramel", "Cream"],
        img: [
            "images/tote-bag-kulit-caramel.png",
            "images/tote-bag-kulit-cream.png"
        ],
        desc: "Tas tote warna caramel & cream dengan desain klasik dan detail gantungan kecil yang membuat penampilan semakin manis."
    },

    {
        id: 3,
        name: "Mivora Backpack",
        cat: "Ransel",
        price: 299000,
        sku: "TN-003",
        cl: ["Hitam", "Cream", "Taupe"],
        img: [
            "images/backpack-hitam.png",
            "images/backpack-cream.png",
            "images/backpack-taupe.png"
        ],
        desc: "Tas ransel praktis dengan ruang penyimpanan untuk kebutuhan kampus."
    },

    {
        id: 4,
        name: "Luvina Backpack",
        cat: "Ransel",
        price: 399000,
        sku: "TN-004",
        cl: ["Brown", "Khaki"],
        img: [
            "images/tas-ransel-brown.png",
            "images/tas-ransel-khaki.png"
        ],
        desc: "Ransel motif klasik dengan perpaduan warna cream dan cokelat yang memberikan kesan vintage, cute, dan stylish."
    },

    {
        id: 5,
        name: "Amoura Mini Bag",
        cat: "Selempang",
        price: 275000,
        sku: "TN-005",
        cl: ["Brown", "Cream", "Hitam"],
        img: [
            "images/Tas-selempang-brown.png",
            "images/Tas-selempang-cream.png",
            "images/Tas-selempang-hitam.png"
        ],
        desc: "Tas mini warna brown, cream, dan hitam dengan detail aksesori gold yang membuat penampilan terlihat manis dan berkelas."
    },

    {
        id: 6, 
        name: "Kaira Sling Bag",
        cat: "Selempang",
        price: 219000,
        sku: "TN-006",
        cl: ["Hitam"],
        img: [
            "images/Selempang-pria-black.png",
        ],
        desc: "Tas selempang pria dengan desain simpel dan modern."
    },

    {
        id: 7,
        name: "Roselle Clutch",
        cat: "Clutch",
        price: 215000,
        sku: "TN-007",
        cl: ["Brown", "Cream"],
        img: [
            "images/Tas Clutch-brown.png",
            "images/Tas Clutch-cream.png"
        ],
        desc: "Clutch warna brown & cream,  dengan detail lingkaran gold yang memberikan kesan anggun untuk acara formal maupun pesta."
    },

    {
        id: 8,
        name: "Veloura Wallet",
        cat: "Clutch",
        price: 199000,
        sku: "TN-008",
        cl: ["Abu-abu", "Brown"],
        img: [
            "images/dompet-abu.png",
            "images/dompet-brown.png"
        ],
        desc: "Dompet minimalis dengan warna elegan dan desain simpel untuk menyimpan uang serta kartu agar lebih rapi."
    }

];


/* 3. ILUSTRASI TAS SVG */

function shade(hex, amount) {
    const n = parseInt(hex.slice(1), 16);

    const f = v => Math.round(v * (1 - amount));

    return `rgb(
        ${f(n >> 16)},
        ${f((n >> 8) & 255)},
        ${f(n & 255)}
    )`;
}

function bagSVG(type, color) {

    const c = color || "#b39a74";
    const d = shade(c, 0.2);
    const s = shade(c, 0.4);

    const S = {

        Tote: `
            <path d="M70 80C70 20 130 20 130 80"
                fill="none" stroke="${s}" stroke-width="7"/>
            <path d="M45 80H155L148 170Q147 178 139 178H61Q53 178 52 170Z"
                fill="${c}"/>
            <rect x="45" y="80" width="110" height="12"
                fill="${d}"/>
        `,

        Ransel: `
            <path d="M85 45C85 25 115 25 115 45"
                fill="none" stroke="${s}" stroke-width="6"/>
            <rect x="48" y="40" width="104" height="138"
                rx="34" fill="${c}"/>
            <rect x="66" y="108" width="68" height="46"
                rx="12" fill="${d}"/>
            <path d="M66 82H134"
                stroke="${s}" stroke-width="5"/>
        `,

        Selempang: `
            <path d="M62 70C40 -10 160 -10 138 70"
                fill="none" stroke="${s}" stroke-width="6"/>
            <path d="M45 72H155L147 160Q146 168 138 168H62Q54 168 53 160Z"
                fill="${c}"/>
            <path d="M45 72H155L150 112H50Z"
                fill="${d}"/>
            <circle cx="100" cy="112" r="6" fill="${s}"/>
        `,

        Clutch: `
            <rect x="30" y="70" width="140" height="90"
                rx="14" fill="${c}"/>
            <path d="M30 84Q30 70 44 70H156Q170 70 170 84L100 122Z"
                fill="${d}"/>
            <circle cx="100" cy="122" r="7" fill="${s}"/>
        `
    };

    return `
        <svg viewBox="0 0 200 200"
            role="img"
            aria-label="Ilustrasi tas ${type}">
            ${S[type] || S.Tote}
        </svg>
    `;
}


/* 4. FUNGSI GAMBAR PRODUK */

function gambar(p, ci) {

    if (p.img && p.img[ci]) {

        return `
            <img
                src="${p.img[ci]}"
                alt="${p.name} warna ${p.cl[ci]}"
                loading="lazy"
            >
        `;
    }

    return bagSVG(
        p.cat,
        COLORS[p.cl[ci]]
    );
}


/* 5. HELPER & LOCAL STORAGE */

const rupiah = n =>
    "Rp " + Number(n).toLocaleString("id-ID");

const getStorage = (key, fallback) => {
    try {
        const value = JSON.parse(localStorage.getItem(key));
        return value ?? fallback;
    } catch {
        return fallback;
    }
};

const getCart = () => getStorage("cart", {});
const getSaved = () => getStorage("saved", {});
const getOrders = () => getStorage("orders", []);

function saveCart(cart) {
    localStorage.setItem("cart", JSON.stringify(cart));
    updateBadge();
}

function updateBadge() {

    const cart = getCart();

    let jumlah = 0;

    Object.values(cart).forEach(q => {
        jumlah += Number(q) || 0;
    });

    $(".badge").text(jumlah);
}

function toast(message) {

    $("#toast")
        .stop(true, true)
        .text(message)
        .fadeIn(150)
        .delay(1600)
        .fadeOut(250);
}

function escapeHTML(value) {

    return String(value ?? "").replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
    })[char]);
}

function parseKey(key) {

    const [id, ci] = key.split("-");

    const p = products.find(x => x.id === Number(id));

    if (!p || !p.cl[Number(ci)]) {
        return null;
    }

    return {
        p,
        ci: Number(ci),
        warna: p.cl[Number(ci)]
    };
}

function cartTotal() {

    const cart = getCart();

    let total = 0;

    for (const key in cart) {

        const item = parseKey(key);

        if (item) {
            total += item.p.price * cart[key];
        }
    }

    return total;
}


/*  6. KATALOG PRODUK */

let kategori = "Semua";

function renderProducts() {

    const kata = ($("#cari").val() || "").toLowerCase();
    const urut = $("#urut").val();

    let list = products.filter(p => {

        return (
            (kategori === "Semua" || p.cat === kategori) &&
            p.name.toLowerCase().includes(kata)
        );

    });

    if (urut === "murah") {
        list.sort((a, b) => a.price - b.price);
    }

    if (urut === "mahal") {
        list.sort((a, b) => b.price - a.price);
    }

    let html = "";

    list.forEach(p => {

        html += `
            <a class="card" href="product.html?id=${p.id}">

                <div class="thumb">
                    ${gambar(p, 0)}
                </div>

                <div class="info">

                    <small>${p.cat}</small>

                    <h3>${p.name}</h3>

                    <span class="price">
                        ${rupiah(p.price)}
                    </span>

                    <small>
                        ${p.cl.length} pilihan warna
                    </small>

                </div>

            </a>
        `;

    });

    $("#produk").html(
        html ||
        '<p class="empty">Tidak ada tas yang cocok. Coba kata kunci atau kategori lain.</p>'
    );
}

function initKatalog() {

    const categories = [
        "Semua",
        ...new Set(products.map(p => p.cat))
    ];

    categories.forEach(c => {

        const button = document.createElement("button");

        button.className = "chip" + (
            c === kategori ? " on" : ""
        );

        button.textContent = c;

        button.addEventListener("click", () => {

            kategori = c;

            document.querySelectorAll(".chip").forEach(x => {
                x.classList.toggle("on", x === button);
            });

            renderProducts();

        });

        document.getElementById("kategori").appendChild(button);

    });

    $("#cari").on("input", renderProducts);
    $("#urut").on("change", renderProducts);

    renderProducts();
}


/* 7. DETAIL PRODUK */

function initProduk() {

    const id = Number(
        new URLSearchParams(location.search).get("id")
    );

    const p = products.find(x => x.id === id);

    if (!p) {

        $("#detail").html(`
            <p class="empty">
                Produk tidak ditemukan.
                <a href="index.html">Kembali ke katalog</a>
            </p>
        `);

        return;
    }

    let ci = 0;
    let qty = 1;

    document.title = p.name + " | NADÉRA";

    function draw() {

        const warna = p.cl[ci];

        $("#detail").html(`

            <div>

                <div class="big">
                    ${gambar(p, ci)}
                </div>

                <div class="thumbs">

                    ${p.cl.map((w, i) => `
                        <button
                            data-i="${i}"
                            class="${i === ci ? "on" : ""}"
                            aria-label="Warna ${w}">
                            ${gambar(p, i)}
                        </button>
                    `).join("")}

                </div>

            </div>

            <div>

                <p class="crumb">
                    <a href="index.html">Katalog</a> / ${p.cat}
                </p>

                <h1>${p.name}</h1>

                <span class="price">
                    ${rupiah(p.price)}
                </span>

                <p>${p.desc}</p>

                <div class="sec">

                    <b>Warna: ${warna}</b>

                    ${p.cl.map((w, i) => `
                        <button
                            class="opt ${i === ci ? "on" : ""}"
                            data-i="${i}">
                            ${w}
                        </button>
                    `).join("")}

                </div>

                <div class="sec buy">

                    <span class="qty">

                        <button id="min" aria-label="Kurangi">-</button>

                        <span>${qty}</span>

                        <button id="plus" aria-label="Tambah">+</button>

                    </span>

                    <button class="btn" id="tambah">
                        Tambah ke keranjang
                    </button>

                </div>

                <div class="sec">
                    SKU: ${p.sku}
                </div>

                <div class="sec">
                    Kategori: ${p.cat}
                </div>

            </div>

        `);
    }

    $("#detail").on(
        "click",
        ".thumbs button, .opt",
        function () {

            ci = Number($(this).data("i"));

            draw();
        }
    );

    $("#detail").on("click", "#plus", () => {

        qty++;

        draw();

    });

    $("#detail").on("click", "#min", () => {

        if (qty > 1) qty--;

        draw();

    });

    $("#detail").on("click", "#tambah", () => {

        const cart = getCart();
        const key = p.id + "-" + ci;

        cart[key] = (cart[key] || 0) + qty;

        saveCart(cart);

        toast(
            `${p.name} (${p.cl[ci]}) × ${qty} masuk keranjang`
        );

    });

    draw();
}


/* 8. PRODUK DISIMPAN */

function putSaved(saved) {

    localStorage.setItem(
        "saved",
        JSON.stringify(saved)
    );
}


/* 9. KERANJANG BELANJA */

let draft = {};

function dirty() {

    return JSON.stringify(draft) !==
        JSON.stringify(getCart());
}

function itemRow(key, qty, disimpan) {

    const item = parseKey(key);

    if (!item) return "";

    const { p, ci, warna } = item;

    const jumlah = disimpan

        ? `<span>${qty}</span>`

        : `
            <span class="qty">

                <button data-a="-" data-k="${key}">-</button>

                <span>${qty}</span>

                <button data-a="+" data-k="${key}">+</button>

            </span>
        `;

    const aksi = disimpan

        ? `
            <button class="btn ghost"
                data-a="pindah" data-k="${key}">
                Pindah ke keranjang
            </button>

            <button class="btn ghost"
                data-a="hapus-s" data-k="${key}">
                Hapus
            </button>
        `

        : `
            <button class="btn ghost"
                data-a="simpan" data-k="${key}">
                Simpan
            </button>

            <button class="btn ghost"
                data-a="hapus" data-k="${key}">
                Hapus
            </button>
        `;

    return `

        <tr>

            <td>

                <div class="mini">

                    <div>
                        ${gambar(p, ci)}
                    </div>

                    <span>
                        <strong>${p.name}</strong>
                        <br>
                        <small>Warna: ${warna}</small>
                    </span>

                </div>

            </td>

            <td class="hide-s">
                ${rupiah(p.price)}
            </td>

            <td>${jumlah}</td>

            <td>
                ${rupiah(p.price * qty)}
            </td>

            <td>
                <span class="aksi">${aksi}</span>
            </td>

        </tr>
    `;
}

function renderCart() {

    const keys = Object.keys(draft);
    const saved = getSaved();
    const savedKeys = Object.keys(saved);

    let total = 0;

    keys.forEach(key => {

        const item = parseKey(key);

        if (item) {
            total += item.p.price * draft[key];
        }

    });

    $("#isi").html(

        keys.map(key =>
            itemRow(key, draft[key], false)
        ).join("") ||

        `
            <tr>
                <td colspan="5" class="empty">
                    Keranjang kosong.
                    <a href="index.html">Pilih tas dulu</a>.
                </td>
            </tr>
        `
    );

    $("#total").text(rupiah(total));

    $("#update").prop("disabled", !dirty());

    $("#catatan").text(
        dirty()
            ? "Jumlah sudah diubah tapi belum disimpan. Klik Update keranjang."
            : ""
    );

    $("#saved-box").toggle(savedKeys.length > 0);

    $("#isi-s").html(
        savedKeys.map(key =>
            itemRow(key, saved[key], true)
        ).join("")
    );
}


/*  10. AKSI KERANJANG*/

function handleAksi(el) {

    const action = el.dataset.a;
    const key = el.dataset.k;

    const item = parseKey(key);

    if (!item) return;

    const nama = item.p.name;

    if (action === "+") {

        draft[key]++;

    }

    else if (action === "-") {

        if (draft[key] > 1) {
            draft[key]--;
        }

    }

    else if (action === "hapus") {

        if (!confirm(`Hapus "${nama}" dari keranjang?`)) {
            return;
        }

        const cart = getCart();

        delete cart[key];
        delete draft[key];

        saveCart(cart);

        toast("Produk dihapus");

    }

    else if (action === "simpan") {

        const saved = getSaved();
        const cart = getCart();

        saved[key] = (saved[key] || 0) + draft[key];

        delete cart[key];
        delete draft[key];

        putSaved(saved);
        saveCart(cart);

        toast("Produk disimpan untuk nanti");

    }

    else if (action === "pindah") {

        const saved = getSaved();
        const cart = getCart();

        cart[key] = (cart[key] || 0) + saved[key];

        draft[key] = cart[key];

        delete saved[key];

        putSaved(saved);
        saveCart(cart);

        toast("Produk dipindahkan ke keranjang");

    }

    else if (action === "hapus-s") {

        if (!confirm(`Hapus "${nama}" dari daftar simpan?`)) {
            return;
        }

        const saved = getSaved();

        delete saved[key];

        putSaved(saved);

        toast("Produk dihapus dari daftar simpan");

    }
}

function initCart() {

    draft = getCart();

    $("#area").on("click", "button[data-a]", function () {

        handleAksi(this);

        renderCart();

    });

    $("#update").on("click", () => {

        saveCart({ ...draft });

        toast("Keranjang berhasil diperbarui");

        renderCart();

    });

    $("#lanjut").on("click", function (e) {

        if (dirty()) {

            e.preventDefault();

            toast("Klik Update keranjang terlebih dahulu");

        }

        else if (!Object.keys(getCart()).length) {

            e.preventDefault();

            toast("Keranjang masih kosong");

        }

    });

    renderCart();
}


/*  
   11. RINGKASAN CHECKOUT
  */

function lineItem(key, qty, disimpan) {

    const item = parseKey(key);

    if (!item) return "";

    const { p, ci, warna } = item;

    const jumlah = disimpan

        ? `<span>Jumlah: ${qty}</span>`

        : `
            <span class="qty">
                <button data-a="-" data-k="${key}">-</button>
                <span>${qty}</span>
                <button data-a="+" data-k="${key}">+</button>
            </span>
        `;

    const aksi = disimpan

        ? `
            <button class="btn ghost"
                data-a="pindah" data-k="${key}">
                Pindah ke keranjang
            </button>

            <button class="btn ghost"
                data-a="hapus-s" data-k="${key}">
                Hapus
            </button>
        `

        : `
            <button class="btn ghost"
                data-a="simpan" data-k="${key}">
                Simpan
            </button>

            <button class="btn ghost"
                data-a="hapus" data-k="${key}">
                Hapus
            </button>
        `;

    return `

        <div class="line">

            <div class="mini">

                <div>
                    ${gambar(p, ci)}
                </div>

                <span>
                    <strong>${p.name}</strong>
                    <br>
                    <small>
                        Warna: ${warna} · ${rupiah(p.price)}
                    </small>
                </span>

            </div>

            <div class="lrow">

                ${jumlah}

                <strong>
                    ${rupiah(p.price * qty)}
                </strong>

            </div>

            <div class="aksi">
                ${aksi}
            </div>

        </div>
    `;
}

function renderRingkas() {

    const keys = Object.keys(draft);
    const saved = getSaved();
    const savedKeys = Object.keys(saved);

    let total = 0;

    keys.forEach(key => {

        const item = parseKey(key);

        if (item) {
            total += item.p.price * draft[key];
        }

    });

    $("#ringkas").html(

        keys.length

            ? keys.map(key =>
                lineItem(key, draft[key], false)
            ).join("") +

            `
                <p class="sumtot">
                    <strong>Total</strong>
                    <strong>${rupiah(total)}</strong>
                </p>

                <p class="catatan">
                    ${dirty()
                        ? "Jumlah belum disimpan. Klik Update keranjang."
                        : ""}
                </p>

                <button
                    class="btn"
                    id="update"
                    type="button"
                    ${dirty() ? "" : "disabled"}>
                    Update keranjang
                </button>
            `

            : `
                <p>
                    Belum ada barang.
                    <a href="index.html">Belanja dulu</a>.
                </p>
            `
    );

    $("#saved-box").toggle(savedKeys.length > 0);

    $("#saved-s").html(
        savedKeys.map(key =>
            lineItem(key, saved[key], true)
        ).join("")
    );

    $("#qris-total").text(rupiah(cartTotal()));
}


/*  12. VALIDASI FORM CHECKOUT*/

const rules = {

    nama: value =>
        value.trim().length >= 3 ||
        "Nama minimal 3 karakter.",

    email: value =>
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) ||
        "Format email belum benar.",

    hp: value =>
        /^(08|628|\+628)\d{8,11}$/.test(
            value.replace(/[\s-]/g, "")
        ) ||
        "Nomor HP harus diawali 08 atau +628.",

    alamat: value =>
        value.trim().length >= 10 ||
        "Alamat minimal 10 karakter.",

    bayar: value =>
        value !== "" ||
        "Pilih metode pembayaran."

};

function cekField(id) {

    const el = document.getElementById(id);

    const hasil = rules[id](el.value);

    el.classList.toggle("bad", hasil !== true);

    document.getElementById("err-" + id).textContent =
        hasil === true ? "" : hasil;

    return hasil === true;
}


/*  13. RIWAYAT PESANAN */

function renderRiwayat() {

    const orders = getOrders();

    $("#riwayat").html(

        orders.length

            ? orders.map(o => `

                <div class="line">

                    <strong>
                        ${escapeHTML(o.kode)}
                    </strong>

                    <br>

                    <small>
                        ${escapeHTML(o.tanggal)}
                    </small>

                    <p>
                        ${escapeHTML(o.nama)}
                    </p>

                    <p>
                        ${escapeHTML(o.bayar)}
                    </p>

                    <strong>
                        ${rupiah(o.total)}
                    </strong>

                    <p>
                        ${o.items?.length || 0} jenis produk
                    </p>

                    <button
                        class="btn ghost"
                        data-kode="${escapeHTML(o.kode)}">
                        Hapus riwayat
                    </button>

                </div>

            `).join("") +

            `
                <button
                    class="btn ghost"
                    id="hapus-semua"
                    style="margin-top:.8rem">
                    Hapus semua riwayat
                </button>
            `

            : "<p>Belum ada pesanan.</p>"

    );
}


/* 14. CHECKOUT */

function initCheckout() {

    draft = getCart();

    renderRingkas();

    // Aksi produk di ringkasan
    $("#ringkas-box").on(
        "click",
        "button[data-a]",
        function () {

            handleAksi(this);

            renderRingkas();

        }
    );

    // Update keranjang
    $("#ringkas-box").on("click", "#update", () => {

        saveCart({ ...draft });

        toast("Keranjang berhasil diperbarui");

        renderRingkas();

    });

    // Metode pembayaran
    $("#bayar").on("change", function () {

        $("#qris").toggle(this.value === "QRIS");

        $("#qris-total").text(rupiah(cartTotal()));

    });

    // Validasi input
    Object.keys(rules).forEach(id => {

        document.getElementById(id).addEventListener(
            "blur",
            () => cekField(id)
        );

    });

    // Hapus satu riwayat
    $("#riwayat").on("click", "button[data-kode]", function () {

        if (!confirm("Hapus riwayat pesanan ini?")) {
            return;
        }

        const orders = getOrders().filter(
            o => o.kode !== this.dataset.kode
        );

        localStorage.setItem(
            "orders",
            JSON.stringify(orders)
        );

        renderRiwayat();

        toast("Riwayat pesanan dihapus");

    });

    // Hapus seluruh riwayat
    $("#riwayat").on("click", "#hapus-semua", function () {

        if (!confirm("Hapus semua riwayat pesanan?")) {
            return;
        }

        localStorage.removeItem("orders");

        renderRiwayat();

        toast("Semua riwayat dihapus");

    });

    // Submit pesanan
    $("#form").on("submit", function (e) {

        e.preventDefault();

        if (dirty()) {

            toast("Klik Update keranjang terlebih dahulu");

            return;
        }

        const cart = getCart();

        if (!Object.keys(cart).length) {

            toast("Keranjang masih kosong");

            return;
        }

        let valid = true;

        Object.keys(rules).forEach(id => {

            if (!cekField(id)) {
                valid = false;
            }

        });

        if (!valid) return;

        const nama = document.getElementById("nama").value.trim();
        const email = document.getElementById("email").value.trim();
        const hp = document.getElementById("hp").value.trim();
        const alamat = document.getElementById("alamat").value.trim();
        const bayar = document.getElementById("bayar").value;

        // Simpan rincian produk
        const items = Object.keys(cart).map(key => {

            const item = parseKey(key);

            if (!item) return null;

            return {
                id: item.p.id,
                nama: item.p.name,
                warna: item.warna,
                harga: item.p.price,
                jumlah: cart[key],
                subtotal: item.p.price * cart[key],
                gambar: item.p.img[item.ci]
            };

        }).filter(Boolean);

        const total = cartTotal();

        // Data pesanan
        const order = {

            kode: "TAS-" + Date.now().toString().slice(-8),

            nama,
            email,
            hp,
            alamat,
            bayar,

            total,
            items,

            tanggal: new Date().toLocaleString("id-ID"),

            status: "Pesanan diterima"

        };

        const orders = getOrders();

        orders.unshift(order);

        localStorage.setItem(
            "orders",
            JSON.stringify(orders)
        );

        // Kosongkan keranjang
        saveCart({});

        draft = {};

        // Reset formulir
        this.reset();

        $("#qris").hide();

        $(".error").text("");
        $("input, textarea, select").removeClass("bad");

        // Tampilkan konfirmasi
        $("#hasil").html(`

            <div class="ok">

                <h3>Pesanan berhasil dibuat!</h3>

                <p>
                    Nomor pesanan:
                    <strong>${escapeHTML(order.kode)}</strong>
                </p>

                <p>
                    Terima kasih, ${escapeHTML(order.nama)}.
                </p>

                <p>
                    Total pembayaran:
                    <strong>${rupiah(order.total)}</strong>
                </p>

                <p>
                    Metode pembayaran:
                    ${escapeHTML(order.bayar)}
                </p>

                <p>
                    Status:
                    ${escapeHTML(order.status)}
                </p>

            </div>

        `);

        renderRingkas();
        renderRiwayat();

        toast("Pesanan berhasil disimpan");

    });

    renderRiwayat();

}


/* 15. INISIALISASI WEBSITE */

document.addEventListener("DOMContentLoaded", () => {

    updateBadge();

    const page = document.body.dataset.page;

    if (page === "katalog") {
        initKatalog();
    }

    if (page === "produk") {
        initProduk();
    }

    if (page === "cart") {
        initCart();
    }

    if (page === "checkout") {
        initCheckout();
    }

});
