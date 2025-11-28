<?php
header('Content-Type: application/json; charset=utf-8');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

require_once 'config.php';

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    try {
        $input = file_get_contents('php://input');
        $data = json_decode($input, true);
        
        if (!$data || !isset($data['nome']) || !isset($data['telefone'])) {
            throw new Exception('Dados obrigatórios não fornecidos');
        }
        
        $db = new Database();
        $conn = $db->getConnection();
        
        $stmt = $conn->prepare("
            INSERT INTO visitantes 
            (nome, telefone, cep, endereco, numero, complemento, bairro, cidade, estado, aceita_visita, polo, igreja, ip_acesso)
            VALUES 
            (:nome, :telefone, :cep, :endereco, :numero, :complemento, :bairro, :cidade, :estado, :aceita_visita, :polo, :igreja, :ip_acesso)
        ");
        
        $stmt->execute([
            ':nome' => $data['nome'],
            ':telefone' => $data['telefone'],
            ':cep' => $data['cep'] ?? '',
            ':endereco' => $data['endereco'] ?? '',
            ':numero' => $data['numero'] ?? '',
            ':complemento' => $data['complemento'] ?? '',
            ':bairro' => $data['bairro'] ?? '',
            ':cidade' => $data['cidade'] ?? '',
            ':estado' => $data['estado'] ?? '',
            ':aceita_visita' => $data['aceita_visita'] ? 1 : 0,
            ':polo' => $data['polo'],
            ':igreja' => $data['igreja'],
            ':ip_acesso' => $_SERVER['REMOTE_ADDR'] ?? ''
        ]);
        
        echo json_encode([
            'success' => true,
            'message' => 'Cadastro realizado com sucesso!',
            'id' => $conn->lastInsertId()
        ]);
        
    } catch (Exception $e) {
        http_response_code(400);
        echo json_encode([
            'success' => false,
            'message' => $e->getMessage()
        ]);
    }
} else {
    http_response_code(405);
    echo json_encode(['success' => false, 'message' => 'Método não permitido']);
}
?>
