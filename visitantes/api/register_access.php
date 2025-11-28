<?php
header('Content-Type: application/json; charset=utf-8');
header('Access-Control-Allow-Origin: *');

require_once 'config.php';

try {
    $polo = $_GET['polo'] ?? '';
    $igreja = $_GET['igreja'] ?? '';
    
    if (empty($polo) || empty($igreja)) {
        throw new Exception('Polo e igreja são obrigatórios');
    }
    
    $db = new Database();
    $conn = $db->getConnection();
    
    $stmt = $conn->prepare("
        INSERT INTO acessos (polo, igreja, ip_acesso, user_agent)
        VALUES (:polo, :igreja, :ip_acesso, :user_agent)
    ");
    
    $stmt->execute([
        ':polo' => $polo,
        ':igreja' => $igreja,
        ':ip_acesso' => $_SERVER['REMOTE_ADDR'] ?? '',
        ':user_agent' => $_SERVER['HTTP_USER_AGENT'] ?? ''
    ]);
    
    echo json_encode(['success' => true]);
    
} catch (Exception $e) {
    echo json_encode(['success' => false, 'message' => $e->getMessage()]);
}
?>
