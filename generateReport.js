// generateReport.js
const { writeFileSync, readFileSync } = require("fs");
const { generateHTMLReport } = require("k6-html-reporter");

const options = {
  jsonFile: "report/result.json",
  output: "report/result.html"
};

const json = JSON.parse(readFileSync(options.jsonFile, "utf8"));
const report = generateHTMLReport(json);

writeFileSync(options.output, report);
console.log(`✅ Relatório HTML gerado em: ${options.output}`);
