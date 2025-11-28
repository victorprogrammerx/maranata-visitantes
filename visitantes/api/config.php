<?php
// Configuração do banco de dados SQLite
class Database {
    private $db;
    
    public function __construct() {
        $dbPath = __DIR__ . '/../data/visitantes.db';
        $dbDir = dirname($dbPath);
        
        // Criar diretório se não existir
        if (!file_exists($dbDir)) {
            mkdir($dbDir, 0755, true);
        }
        
        // Conectar ao SQLite
        $this->db = new PDO('sqlite:' . $dbPath);
        $this->db->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
        
        // Criar tabelas se não existirem
        $this->createTables();
    }
    
    private function createTables() {
        // Tabela de visitantes
        $this->db->exec("
            CREATE TABLE IF NOT EXISTS visitantes (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                nome TEXT NOT NULL,
                telefone TEXT NOT NULL,
                cep TEXT,
                endereco TEXT,
                numero TEXT,
                complemento TEXT,
                bairro TEXT,
                cidade TEXT,
                estado TEXT,
                aceita_visita INTEGER DEFAULT 0,
                polo TEXT NOT NULL,
                igreja TEXT NOT NULL,
                data_cadastro DATETIME DEFAULT CURRENT_TIMESTAMP,
                ip_acesso TEXT
            )
        ");
        
        // Tabela de acessos
        $this->db->exec("
            CREATE TABLE IF NOT EXISTS acessos (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                polo TEXT NOT NULL,
                igreja TEXT NOT NULL,
                ip_acesso TEXT,
                user_agent TEXT,
                data_acesso DATETIME DEFAULT CURRENT_TIMESTAMP
            )
        ");
    }
    
    public function getConnection() {
        return $this->db;
    }
}
?>
