import http from "k6/http";
import { sleep } from "k6";
import { userPayload } from "../../api/data/payload.js";
import { htmlReport } from "https://raw.githubusercontent.com/benc-uk/k6-reporter/main/dist/bundle.js";

// Stress test - validação de estresse para verificar a performance da API sob alta carga e tempo prolongado
export const options = {
  stages: [
    { duration: "10m", target: 200 },
    { duration: "15m", target: 200 },
    { duration: "10m", target: 250 },
    { duration: "20m", target: 250 },
    { duration: "5m", target: 0 },
  ],
  thresholds: {
    http_req_failed: ["rate<0.01"],
    http_req_duration: ["p(95)<500"],
  },
};

export function handleSummary(data) {
  return {
    "report/stress.html": htmlReport(data),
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
