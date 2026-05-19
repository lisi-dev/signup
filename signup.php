<?php
header("Content-Type: application/json");
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type");

include "db.php";

$data = json_decode(file_get_contents("php://input", true));

$name = $data["name"];
$email = $data["email"];
$password = $data["password"];

if ($name == "" || $email == "" || $password == "") {
    echo json_encode([
        "success" => false,
        "message" => "Te gjitha fushat kerkohen te plotesohen"
    ]);
    exit;
}

$stmt = $pdo->prepare("SELECT id FROM users WHERE email = ?");
$stmt->execute([$email]);

if ($stmt->rowCount()>0) {
    echo json_encode([
        "success" => false,
        "message" => "Ky email ekziston"
    ]);
    exit;
}

$hashedPassword = password_hash($password, PASSWORD_BCRYPT);

$stmt = $pdo->prepare("INSERT INTO users (name, email, password) VALUES (?,?,?)");
$stmt -> execute([$name,$email,$hashedPassword]);

echo json_encode([
    "success" => true,
    "message" => "Llogaria u krijua me sukses"
]);
?>