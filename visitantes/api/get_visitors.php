<?php
header('Content-Type: application/json; charset=utf-8');
header('Access-Control-Allow-Origin: *');

require_once 'config.php';

try {
    $db = new Database();
    $conn = $db->getConnection();
    
    $polo = $_GET['polo'] ?? '';
    $igreja = $_GET['igreja'] ?? '';
    $aceita_visita = $_GET['aceita_visita'] ?? '';
    
    $query = "SELECT * FROM visitantes WHERE 1=1";
    $params = [];
    
    if (!empty($polo)) {
        $query .= " AND polo = :polo";
        $params[':polo'] = $polo;
    }
    
    if (!empty($igreja)) {
        $query .= " AND igreja = :igreja";
        $params[':igreja'] = $igreja;
    }
    
    if ($aceita_visita !== '') {
        $query .= " AND aceita_visita = :aceita_visita";
        $params[':aceita_visita'] = $aceita_visita;
    }
    
    $query .= " ORDER BY data_cadastro DESC";
    
    $stmt = $conn->prepare($query);
    $stmt->execute($params);
    $visitantes = $stmt->fetchAll(PDO::FETCH_ASSOC);
    
    echo json_encode([
        'success' => true,
        'visitantes' => $visitantes
    ]);
    
} catch (Exception $e) {
    echo json_encode(['success' => false, 'message' => $e->getMessage()]);
}
?>
