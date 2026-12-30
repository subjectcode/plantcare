<?php
header("Content-Type: application/json");
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");

if ($_SERVER["REQUEST_METHOD"] == "OPTIONS") {
    exit;
}

include "koneksi.php";

$method = $_SERVER["REQUEST_METHOD"];

if ($method == "GET") {
    $hasil = mysqli_query($koneksi, "SELECT * FROM tanaman ORDER BY id DESC");
    $data = [];
    while ($row = mysqli_fetch_assoc($hasil)) {
        $data[] = $row;
    }
    echo json_encode($data);
}

if ($method == "POST") {
    $input = json_decode(file_get_contents("php://input"), true);

    $nama = $input["nama"];
    $kategori = $input["kategori"];
    $lokasi = $input["lokasi"];
    $jadwal = $input["jadwal_siram"];
    $terakhir = $input["terakhir_siram"];
    $catatan = $input["catatan"];

    $query = "INSERT INTO tanaman (nama, kategori, lokasi, jadwal_siram, terakhir_siram, catatan)
              VALUES ('$nama', '$kategori', '$lokasi', '$jadwal', '$terakhir', '$catatan')";
    mysqli_query($koneksi, $query);

    echo json_encode(["pesan" => "Berhasil ditambah"]);
}

if ($method == "PUT") {
    $input = json_decode(file_get_contents("php://input"), true);
    $id = $_GET["id"];

    if (isset($input["aksi"]) && $input["aksi"] == "siram") {
        $hariIni = date("Y-m-d");
        mysqli_query($koneksi, "UPDATE tanaman SET terakhir_siram = '$hariIni' WHERE id = '$id'");
        mysqli_query($koneksi, "INSERT INTO riwayat_siram (tanaman_id, tanggal_siram, catatan_siram) VALUES ('$id', '$hariIni', 'Disiram sesuai jadwal')");
        echo json_encode(["pesan" => "Berhasil disiram"]);
        exit;
    }

    $nama = $input["nama"];
    $kategori = $input["kategori"];
    $lokasi = $input["lokasi"];
    $jadwal = $input["jadwal_siram"];
    $terakhir = $input["terakhir_siram"];
    $catatan = $input["catatan"];

    $query = "UPDATE tanaman SET nama='$nama', kategori='$kategori', lokasi='$lokasi',
              jadwal_siram='$jadwal', terakhir_siram='$terakhir', catatan='$catatan'
              WHERE id='$id'";
    mysqli_query($koneksi, $query);

    echo json_encode(["pesan" => "Berhasil diubah"]);
}

if ($method == "DELETE") {
    $id = $_GET["id"];
    mysqli_query($koneksi, "DELETE FROM tanaman WHERE id = '$id'");
    echo json_encode(["pesan" => "Berhasil dihapus"]);
}
?>
