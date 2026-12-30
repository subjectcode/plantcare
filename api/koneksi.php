<?php
$host = getenv("MYSQLHOST") ?: "localhost";
$user = getenv("MYSQLUSER") ?: "root";
$password = getenv("MYSQLPASSWORD") ?: "";
$database = getenv("MYSQLDATABASE") ?: "db_plantcare";
$port = (int)(getenv("MYSQLPORT") ?: 3306);

$koneksi = mysqli_init();

if (getenv("MYSQLHOST")) {
    mysqli_options($koneksi, MYSQLI_OPT_SSL_VERIFY_SERVER_CERT, false);
    $ok = mysqli_real_connect($koneksi, $host, $user, $password, $database, $port, null, MYSQLI_CLIENT_SSL);
} else {
    $ok = mysqli_real_connect($koneksi, $host, $user, $password, $database, $port);
}

if (!$ok) {
    http_response_code(500);
    echo json_encode(["error" => "Koneksi gagal: " . mysqli_connect_error()]);
    exit;
}
?>
