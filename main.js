import { Command } from "commander";
import fs from "fs";

const program = new Command();

program
  .requiredOption("-i, --input <path>", "input JSON file path")
  .option("-o, --output <path>", "output file path")
  .option("-d, --display", "display result in console")
  .option("-h, --humidity", "show humidity values (Humidity3pm)")
  .option("-r, --rainfall <value>", "filter by rainfall greater than specified", parseFloat);

program.parse(process.argv);

const options = program.opts();


if (!options.input) {
  console.error("Please, specify input file");
  process.exit(1);
}


if (!fs.existsSync(options.input)) {
  console.error("Cannot find input file");
  process.exit(1);
}


const data = JSON.parse(fs.readFileSync(options.input, "utf-8"));

let result = data;


if (options.rainfall !== undefined) {
  result = result.filter(item => item.Rainfall > options.rainfall);
}


const formatted = result.map(item => {
  const rainfall = item.Rainfall ?? "N/A";
  const pressure = item.Pressure3pm ?? "N/A";
  const humidity = options.humidity ? (item.Humidity3pm ?? "N/A") : "";
  return `${rainfall} ${pressure}${options.humidity ? " " + humidity : ""}`;
}).join("\n");


if (options.display) console.log(formatted);
if (options.output) fs.writeFileSync(options.output, formatted);


if (!options.display && !options.output) {
  process.exit(0);
}
