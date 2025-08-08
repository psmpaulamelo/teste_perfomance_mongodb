# Teste de Performance - API com MongoDB

## 📌 Resumo do Projeto

        Este projeto tem como objetivo realizar **testes de performance** em uma API integrada a um banco de dados **MongoDB**.
        São aplicados diferentes tipos de testes para avaliar a estabilidade, desempenho e resiliência da API:

        - **Smoke Test** → Valida rapidamente se o sistema está funcionando.
        - **Load Test** → Mede o desempenho sob carga esperada.
        - **Spike Test** → Avalia o comportamento diante de picos repentinos de requisições.
        - **Stress Test** → Mede os limites máximos de capacidade do sistema.

## 🛠️ Instalação do K6

    O projeto utiliza o [K6](https://k6.io/) como ferramenta para execução dos testes.
    Para verificar a versão do K6 utilizar o comando
    k6 version

## 🛠️ Conectado ao MongoDB

    npx nodemon server.js

## 🚀 Rodando os Testes

    1. Smoke Test
    k6 run tests/smoke/smoke_test.js

    2. Load Test
    k6 run tests/load/load_test.js

    3. Spike Test
    k6 run tests/spike/spike_test.js

    4. Stress Test
    k6 run tests/stress/stress_test.js

## 📊 Gerando Relatórios de Performance

    Abra o arquivo report/result.html no navegador para visualizar.

## 📌 Observações

    Certifique-se de que o MongoDB esteja em execução antes de rodar os testes.
    Ajuste as configurações de thresholds e vus nos scripts de teste conforme sua necessidade.
