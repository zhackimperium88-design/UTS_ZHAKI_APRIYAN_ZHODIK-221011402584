const form = document.getElementById("formPendaftaran");

const tbody =
    document.querySelector("#tableData tbody");

// AMBIL DATA LOCAL STORAGE
let dataPendaftaran =
    JSON.parse(localStorage.getItem("pendaftaran")) || [];

// TAMPILKAN DATA SAAT PERTAMA LOAD
tampilkanData();

// SUBMIT FORM
form.addEventListener("submit", function (e) {

    e.preventDefault();

    // INPUT
    let kode =
        document.getElementById("kode").value;

    let nama =
        document.getElementById("nama").value;

    let tempatLahir =
        document.getElementById("tempatLahir").value;

    let tgl =
        document.getElementById("tgl").value;

    let jk =
        document.getElementById("jk").value;

    let hp =
        document.getElementById("hp").value;

    let email =
        document.getElementById("email").value;

    let asal =
        document.getElementById("asal").value;

    let ortu =
        document.getElementById("ortu").value;

    let alamat =
        document.getElementById("alamat").value;

    let mat =
        parseInt(document.getElementById("mat").value);

    let ing =
        parseInt(document.getElementById("ing").value);

    let umum =
        parseInt(document.getElementById("umum").value);

    // VALIDASI NILAI
    if (mat > 100 || ing > 100 || umum > 100) {

        Swal.fire({
            icon: 'error',
            title: 'Nilai maksimal 100'
        });

        return;
    }

    // TEMPAT TES
    let tempatTes = "";

    if (kode.charAt(0).toUpperCase() == "A") {
        tempatTes = "Gedung A";
    }
    else if (kode.charAt(0).toUpperCase() == "B") {
        tempatTes = "Gedung B";
    }
    else {
        tempatTes = "Viktor";
    }

    // GELOMBANG & BULAN
    let gelombang =
        kode.charAt(1);

    let bulanTes =
        kode.charAt(kode.length - 1);

    // RATA-RATA
    let rata =
        ((mat + ing + umum) / 3).toFixed(2);

    // KETERANGAN
    let keterangan = "";

    if (rata >= 70) {
        keterangan = "Lulus";
    }
    else if (rata >= 60) {
        keterangan = "Cadangan";
    }
    else {
        keterangan = "Tidak Lulus";
    }

    // OBJECT DATA
    const data = {

        kode,
        nama,
        tempatLahir,
        tgl,
        jk,
        hp,
        email,
        asal,
        ortu,
        alamat,
        tempatTes,
        gelombang,
        bulanTes,
        mat,
        ing,
        umum,
        rata,
        keterangan

    };

    // SIMPAN KE ARRAY
    dataPendaftaran.push(data);

    // SIMPAN KE LOCAL STORAGE
    localStorage.setItem(
        "pendaftaran",
        JSON.stringify(dataPendaftaran)
    );

    // TAMPILKAN ULANG
    tampilkanData();

    // RESET FORM
    form.reset();

    // ALERT
    Swal.fire({
        icon: 'success',
        title: 'Berhasil',
        text: 'Data berhasil disimpan'
    });

});

// FUNCTION TAMPILKAN DATA
function tampilkanData() {

    tbody.innerHTML = "";

    let totalLulus = 0;
    let totalTidak = 0;

    dataPendaftaran.forEach((d, index) => {

        tbody.innerHTML += `

        <tr>

            <td>${d.kode}</td>
            <td>${d.nama}</td>
            <td>${d.tempatLahir}</td>
            <td>${d.tgl}</td>
            <td>${d.jk}</td>
            <td>${d.hp}</td>
            <td>${d.email}</td>
            <td>${d.asal}</td>
            <td>${d.ortu}</td>
            <td>${d.alamat}</td>
            <td>${d.tempatTes}</td>
            <td>${d.gelombang}</td>
            <td>${d.bulanTes}</td>
            <td>${d.mat}</td>
            <td>${d.ing}</td>
            <td>${d.umum}</td>
            <td>${d.rata}</td>
            <td>${d.keterangan}</td>

            <td>

                <button
                    class="btn btn-danger btn-sm"
                    onclick="hapusData(${index})">

                    Hapus

                </button>

            </td>

        </tr>

        `;

        // HITUNG LULUS
        if (d.keterangan == "Lulus") {
            totalLulus++;
        }

        // HITUNG TIDAK LULUS
        if (d.keterangan == "Tidak Lulus") {
            totalTidak++;
        }

    });

    // STATISTIK
    document.getElementById("total").innerText =
        dataPendaftaran.length;

    document.getElementById("lulus").innerText =
        totalLulus;

    document.getElementById("tidak").innerText =
        totalTidak;

}

// FUNCTION SEARCH
function searchData() {

    let input =
        document.getElementById("search")
        .value
        .toLowerCase();

    let rows =
        document.querySelectorAll("#tableData tbody tr");

    rows.forEach((row) => {

        let text =
            row.innerText.toLowerCase();

        row.style.display =
            text.includes(input)
            ? ""
            : "none";

    });

}

// FUNCTION DARK MODE
function toggleDarkMode() {

    document.body.classList.toggle("dark-mode");

}

// FUNCTION HAPUS DATA
function hapusData(index) {

    Swal.fire({

        title: 'Yakin ingin menghapus?',
        text: 'Data tidak bisa dikembalikan!',
        icon: 'warning',
        showCancelButton: true,
        confirmButtonText: 'Ya, Hapus!',
        cancelButtonText: 'Batal'

    }).then((result) => {

        if (result.isConfirmed) {

            // HAPUS DATA ARRAY
            dataPendaftaran.splice(index, 1);

            // UPDATE LOCAL STORAGE
            localStorage.setItem(
                "pendaftaran",
                JSON.stringify(dataPendaftaran)
            );

            // REFRESH TABEL
            tampilkanData();

            Swal.fire({
                icon: 'success',
                title: 'Berhasil',
                text: 'Data berhasil dihapus'
            });

        }

    });

}

// FUNCTION HAPUS SEMUA DATA
function hapusSemuaData() {

    Swal.fire({

        title: 'Hapus semua data?',
        text: 'Semua data mahasiswa akan dihapus!',
        icon: 'warning',
        showCancelButton: true,
        confirmButtonText: 'Ya',
        cancelButtonText: 'Batal'

    }).then((result) => {

        if (result.isConfirmed) {

            // HAPUS LOCAL STORAGE
            localStorage.removeItem("pendaftaran");

            // RESET ARRAY
            dataPendaftaran = [];

            // REFRESH
            tampilkanData();

            Swal.fire({
                icon: 'success',
                title: 'Berhasil',
                text: 'Semua data berhasil dihapus'
            });

        }

    });

}