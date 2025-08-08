# Plano de Teste de Performance de API com Integração ao MongoDB

## 🎯 Objetivo do Teste

Validar a performance da API responsável por realizar cadastros de usuários no banco de dados **MongoDB**, sob diferentes condições de carga.  
O teste deve verificar:

- Capacidade de lidar com múltiplos usuários simultâneos.
- Identificação de pontos de latência.
- Identificação de falhas sob carga e picos.

## 1️⃣ Critérios de Teste

### ✅ Funcionais
- API deve aceitar cadastros com `id` e `email` únicos.
- API deve persistir corretamente os dados no MongoDB.
- API deve retornar **status 201** em cadastros bem-sucedidos.
- API deve rejeitar cadastros duplicados com **status 409**.
- Método **GET** deve retornar registros cadastrados corretamente.
- API deve responder dentro do tempo máximo configurado para cada teste.

### ⚙️ Não Funcionais
- **Performance:** Tempo médio de resposta (`req_duration`) dentro do SLA:
  - **< 500 ms** em condições normais.
- **Confiabilidade:** Taxa de falhas (`req_failed`) ≤ 1% nos cenários de carga e spike.
- **Escalabilidade:** API deve suportar o aumento progressivo de usuários simultâneos sem degradação crítica.
- **Resiliência:** API deve se recuperar após picos de carga sem impacto persistente na performance.
- **Estabilidade:** Manter performance estável em uso prolongado (cenário de stress).

## 2️⃣ Escopo do Teste

Será criado um banco de dados no **MongoDB** para receber as seguintes informações:

```json
{
  "id": 0,
  "nome": "Usuário Teste",
  "email": "usuario@email.com",
  "endereco": "Rua Exemplo, 123",
  "cidade": "São Paulo",
  "estado": "SP",
  "pais": "Brasil"
}
```

## 3️⃣ Requisitos de Teste

- **Ferramenta de teste de performance:** k6
- **Banco de dados utilizado:** MongoDB
- **Ambiente de teste:** Local
- **Dados para teste:**
  - Massa de dados com `id` e `email` randômicos.
  - Variação de quantidade de **VUs** (usuários virtuais) e tempo de execução nos cenários.

## 3️⃣ Tipos de Teste de Performance

### 🔹 Smoke Test
- **Configuração:**
  - 3 VUs por 1 minuto.
  - Método **GET**.
- **Objetivo:** Validar comunicação mínima entre API e banco de dados.

---

### 🔹 Load Test
- **Configuração:**
  - 100 VUs por 1 min.
  - Ramp-up para 200 VUs por 1 min.
  - Manter 200 VUs por 3 min.
  - Ramp-down para 0 VUs em 5 min.
- **Objetivo:** Simular fluxo contínuo sem sobrecarregar a API.
- **Métricas-chave:** `req_failed`, `req_duration`.

---

### 🔹 Spike Test
- **Configuração:**
  - 100 VUs por 5 min.
  - Ramp-down para 0 VUs em 1 min.
- **Objetivo:** Simular pico de acesso (ex.: Black Friday).
- **Métricas-chave:** `req_failed`, `req_duration`.

---

### 🔹 Stress Test
- **Configuração:**
  - 200 VUs por 10 min.
  - Manter 200 VUs por 15 min.
  - Aumentar para 250 VUs por 10 min.
  - Manter 250 VUs por 20 min.
  - Ramp-down para 0 VUs em 5 min.
- **Objetivo:** Forçar API sob uso prolongado, avaliando resistência.
- **Métricas-chave:** `req_failed`, `req_duration`.

---

## 4️⃣ Apresentação das Métricas

- Após cada execução, será gerado um arquivo HTML com o nome do teste, armazenado na pasta `report`:
  - `load.html`
  - `smoke.html`
  - `spike.html`
  - `stress.html`
    
## 6️⃣ Observações

- Antes de executar os testes, garantir que o ambiente esteja limpo e o banco de dados preparado.
- Monitorar CPU, memória e conexões abertas no servidor durante os testes.
- Utilizar `k6 run` com scripts separados para cada cenário.

