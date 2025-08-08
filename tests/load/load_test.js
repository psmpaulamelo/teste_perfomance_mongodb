import http from "k6/http";
import { sleep } from "k6";
import { userPayload } from "../../api/data/payload.js";
import { htmlReport } from "https://raw.githubusercontent.com/benc-uk/k6-reporter/main/dist/bundle.js";

// Load test - validação de carga para verificar a performance da API sob alta demanda

export const options = {
  stages: [
    { duration: "1m", target: 100 },
    { duration: "2m", target: 100 },
    { duration: "1m", target: 200 },
    { duration: "3m", target: 200 },
    { duration: "5m", target: 0 },
  ],
  thresholds: {
    http_req_failed: ["rate<0.01"],
    http_req_duration: ["p(95)<500"],
  },
};

export function handleSummary(data) {
  return {
    "report/load.html": htmlReport(data),
  };
}

export default function () {
  const uniqueId = __VU * 10000 + __ITER;

  const newUser = {
    ...userPayload,
    id: uniqueId,
    nome: `Usuário ${uniqueId}`,
    email: `usuario${uniqueId}@email.com`,
  };

  const url = "http://localhost:3000/api/users";

  http.post(url, JSON.stringify(newUser), {
    headers: { "Content-Type": "application/json" },
  });

  sleep(1);
}
