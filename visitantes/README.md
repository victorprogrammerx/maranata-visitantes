# 📋 Sistema de Cadastro de Visitantes - Trombetas & Festas 2025

## 🚀 Estrutura do Projeto

\`\`\`
visitantes/
├── api/
│   ├── config.php              # Configuração do banco SQLite
│   ├── save_visitor.php        # API para salvar visitante
│   ├── register_access.php     # API para registrar acessos
│   ├── get_stats.php           # API para estatísticas
│   └── get_visitors.php        # API para listar visitantes
├── admin/
│   ├── index.html              # Painel administrativo
│   └── admin.js                # Scripts do admin
├── data/
│   ├── .htaccess               # Proteção da pasta
│   └── visitantes.db           # Banco SQLite (criado automaticamente)
├── bela-aurora/
│   ├── icm-central/
│   │   └── index.html          # Formulário ICM Central
│   └── icm-norte/
│       └── index.html          # Formulário ICM Norte
├── vale-esperanca/
│   └── icm-sul/
│       └── index.html          # Formulário ICM Sul
├── styles.css                  # Estilos globais
├── script.js                   # Scripts do formulário
└── README.md                   # Este arquivo
\`\`\`

## 🔧 Requisitos

- PHP 7.4 ou superior com suporte a SQLite3
- Servidor web (Apache, Nginx, ou servidor PHP embutido)
- Navegador moderno

## 📦 Instalação

### Opção 1: XAMPP/WAMP (Windows)

1. Copie a pasta `visitantes` para:
   - XAMPP: `C:\xampp\htdocs\`
   - WAMP: `C:\wamp64\www\`

2. Inicie o Apache

3. Acesse: `http://localhost/visitantes/`

### Opção 2: Servidor PHP Embutido

1. Abra o terminal na pasta do projeto

2. Execute:
   \`\`\`bash
   php -S localhost:8000
   \`\`\`

3. Acesse: `http://localhost:8000/`

## 🌐 URLs de Acesso

### Formulários de Cadastro:
- Bela Aurora - ICM Central: `/visitantes/bela-aurora/icm-central/`
- Bela Aurora - ICM Norte: `/visitantes/bela-aurora/icm-norte/`
- Vale Esperança - ICM Sul: `/visitantes/vale-esperanca/icm-sul/`

### Painel Administrativo:
- Admin: `/visitantes/admin/`

## ✨ Funcionalidades

### Para Visitantes:
- ✅ Formulário mobile-first responsivo
- ✅ Busca automática de endereço por CEP
- ✅ Validação de campos obrigatórios
- ✅ Formatação automática de telefone e CEP
- ✅ Opção de aceitar visitas
- ✅ Mensagem de sucesso após cadastro

### Para Administradores:
- ✅ Total de acessos ao sistema
- ✅ Total de cadastros realizados
- ✅ Quantos aceitam/não aceitam visitas
- ✅ Estatísticas por polo e igreja
- ✅ Filtros avançados (polo, igreja, aceita visita)
- ✅ Exportação para Excel/CSV
- ✅ Últimos 20 cadastros em tempo real
- ✅ Atualização automática a cada 30 segundos

## 📱 Design

- **Mobile-First**: Otimizado para celulares
- **Cores**: Dourado (#D4AF37) e Azul Escuro (#1a1f3a)
- **Imagens**: Banner oficial do evento Trombetas & Festas 2025
- **Fonte**: Roboto (corpo) e Playfair Display (títulos)

## 🔒 Segurança

- Banco de dados SQLite protegido por `.htaccess`
- Validação de dados no servidor
- Prepared statements para prevenir SQL Injection
- Registro de IP para rastreabilidade

## 🎯 Como Adicionar Novas Igrejas

1. Crie uma nova pasta em: `visitantes/[polo]/[nova-igreja]/`

2. Copie o arquivo `index.html` de outra igreja

3. Edite as informações:
   \`\`\`html
   <p class="church-name">Nome da Nova Igreja</p>
   <p class="polo-name">Nome do Polo</p>
   \`\`\`

4. A URL será: `/visitantes/[polo]/[nova-igreja]/`

## 📊 Banco de Dados

### Tabela: visitantes
- id (PK)
- nome
- telefone
- cep
- endereco
- numero
- complemento
- bairro
- cidade
- estado
- aceita_visita (0 ou 1)
- polo
- igreja
- data_cadastro
- ip_acesso

### Tabela: acessos
- id (PK)
- polo
- igreja
- ip_acesso
- user_agent
- data_acesso

## 🆘 Solução de Problemas

### Erro "Unable to open database file"
- Verifique permissões da pasta `data/`
- Certifique-se que o PHP tem suporte a SQLite3

### CEP não busca endereço
- Verifique conexão com internet
- API ViaCEP pode estar temporariamente indisponível

### Dados não aparecem no admin
- Verifique se o Apache/PHP está rodando
- Verifique logs de erro do PHP

## 📞 Suporte

Para adicionar mais igrejas, personalizar design ou resolver problemas técnicos, entre em contato com o desenvolvedor.

---

**Igreja Cristã Maranata**  
Trombetas & Festas 2025  
29 de Novembro às 17h
