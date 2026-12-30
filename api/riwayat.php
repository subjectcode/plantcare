<?php
header("Content-Type: application/json");
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: GET, DELETE, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");

if ($_SERVER["REQUEST_METHOD"] == "OPTIONS") {
    exit;
}

include "koneksi.php";

$method = $_SERVER["REQUEST_METHOD"];

if ($method == "GET") {
    $query = "SELECT riwayat_siram.id, tanaman.nama AS nama_tanaman, tanaman.kategori,
                     riwayat_siram.tanggal_siram, riwayat_siram.catatan_siram
              FROM riwayat_siram
              JOIN tanaman ON riwayat_siram.tanaman_id = tanaman.id
              ORDER BY riwayat_siram.id DESC";
    $hasil = mysqli_query($koneksi, $query);

    $data = [];
    while ($row = mysqli_fetch_assoc($hasil)) {
        $data[] = $row;
    }
    echo json_encode($data);
}

if ($method == "DELETE") {
    $id = $_GET["id"];
    mysqli_query($koneksi, "DELETE FROM riwayat_siram WHERE id = '$id'");
    echo json_encode(["pesan" => "Riwayat dihapus"]);
}
?>
