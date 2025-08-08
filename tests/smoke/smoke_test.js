import http from 'k6/http';
import { check, sleep } from 'k6';
import { htmlReport } from "https://raw.githubusercontent.com/benc-uk/k6-reporter/main/dist/bundle.js";

// Smoke test - validação minima para confirmação de que a API segue o minimo necessário dos criterios de aceite


export const options = {
  vus: 3, 
  duration: '1m',
};

export function handleSummary(data) {
  return {
    "report/smoke.html": htmlReport(data),
  };
}

export default () => {
  const Url = 'http://localhost:3000/api/users'
  
  const urlRes = http.get(Url);
  check(urlRes, { 'status returned 200': (r) => r.status == 200 })
  sleep(1);
  
};
