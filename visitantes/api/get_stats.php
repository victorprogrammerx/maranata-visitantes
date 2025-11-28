<?php
header('Content-Type: application/json; charset=utf-8');
header('Access-Control-Allow-Origin: *');

require_once 'config.php';

try {
    $db = new Database();
    $conn = $db->getConnection();
    
    // Total de acessos
    $acessos = $conn->query("SELECT COUNT(*) as total FROM acessos")->fetch(PDO::FETCH_ASSOC);
    
    // Total de cadastros
    $cadastros = $conn->query("SELECT COUNT(*) as total FROM visitantes")->fetch(PDO::FETCH_ASSOC);
    
    // Quem aceita visita
    $aceitam = $conn->query("SELECT COUNT(*) as total FROM visitantes WHERE aceita_visita = 1")->fetch(PDO::FETCH_ASSOC);
    
    // Quem não aceita visita
    $nao_aceitam = $conn->query("SELECT COUNT(*) as total FROM visitantes WHERE aceita_visita = 0")->fetch(PDO::FETCH_ASSOC);
    
    // Acessos por polo
    $acessosPolo = $conn->query("
        SELECT polo, COUNT(*) as total 
        FROM acessos 
        GROUP BY polo 
        ORDER BY total DESC
    ")->fetchAll(PDO::FETCH_ASSOC);
    
    // Cadastros por polo
    $cadastrosPolo = $conn->query("
        SELECT polo, COUNT(*) as total 
        FROM visitantes 
        GROUP BY polo 
        ORDER BY total DESC
    ")->fetchAll(PDO::FETCH_ASSOC);
    
    // Cadastros por igreja
    $cadastrosIgreja = $conn->query("
        SELECT polo, igreja, COUNT(*) as total 
        FROM visitantes 
        GROUP BY polo, igreja 
        ORDER BY total DESC
    ")->fetchAll(PDO::FETCH_ASSOC);
    
    // Visitantes recentes
    $recentes = $conn->query("
        SELECT nome, telefone, polo, igreja, aceita_visita, data_cadastro
        FROM visitantes 
        ORDER BY data_cadastro DESC 
        LIMIT 20
    ")->fetchAll(PDO::FETCH_ASSOC);
    
    echo json_encode([
        'success' => true,
        'stats' => [
            'total_acessos' => $acessos['total'],
            'total_cadastros' => $cadastros['total'],
            'aceitam_visita' => $aceitam['total'],
            'nao_aceitam_visita' => $nao_aceitam['total'],
            'acessos_por_polo' => $acessosPolo,
            'cadastros_por_polo' => $cadastrosPolo,
            'cadastros_por_igreja' => $cadastrosIgreja,
            'visitantes_recentes' => $recentes
        ]
    ]);
    
} catch (Exception $e) {
    echo json_encode(['success' => false, 'message' => $e->getMessage()]);
}
?>
