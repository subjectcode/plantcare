<?php
$host = getenv("MYSQLHOST") ?: "localhost";
$user = getenv("MYSQLUSER") ?: "root";
$password = getenv("MYSQLPASSWORD") ?: "";
$database = getenv("MYSQLDATABASE") ?: "db_plantcare";
$port = (int)(getenv("MYSQLPORT") ?: 3306);

$koneksi = mysqli_connect($host, $user, $password, $database, $port);

if (!$koneksi) {
    http_response_code(500);
    echo json_encode(["error" => "Koneksi gagal: " . mysqli_connect_error()]);
    exit;
}
?>
