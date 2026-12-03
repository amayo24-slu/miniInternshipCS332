import { readFile, writeFile, mkdir } from "fs/promises";
import { parse } from "csv-parse/sync";

async function convertTaxRates() {
  // 1. Read the raw CSV file asynchronously
  const csvText = await readFile("./raw_data/ny_tax_rates.csv", "utf-8");

  // 2. Parse CSV rows into an array of JS objects using the header row as keys
  const rows = parse(csvText, {
    columns: true,
    skip_empty_lines: true,
    trim: true,
  });

  // 3. Transform each row into the exact structure defined in tax_rates.schema.json
  const ratesSeed = rows.map((row) => ({
    jurisdiction: row.jurisdiction,
    jurisdiction_type: row.jurisdiction_type,
    parent_county: row.parent_county === "" ? null : row.parent_county,
    tax_rate_percent: Number(row.tax_rate_percent),
    tax_rate_decimal: Number(row.tax_rate_decimal),
    reporting_code: row.reporting_code.padStart(4, "0"),
    includes_mctd_3_8_percent: row.includes_mctd_3_8_percent.toLowerCase() === "true",
    notes: row.notes === "" ? null : row.notes,
  }));

  // 4. Write formatted JSON to processed_data/tax_rates.seed.json
  await writeFile("./processed_data/tax_rates.seed.json", JSON.stringify(ratesSeed, null, 2));
  console.log(`Saved ${ratesSeed.length} tax rate records to processed_data/tax_rates.seed.json`);
}

async function convertBeverageRules() {
  const csvText = await readFile("./raw_data/ny_bev_tax_rules.csv", "utf-8");

  const rows = parse(csvText, {
    columns: true,
    skip_empty_lines: true,
    trim: true,
  });

  // Transform each row into the exact structure defined in bev_tax_rules.schema.json
  const beverageSeed = rows.map((row) => ({
    rule_id: row.rule_id,
    tax_status: row.tax_status,
    is_exempt: row.is_exempt.toLowerCase() === "true",
    beverage_category: row.beverage_category,
    keywords: row.keywords.split("|").map((word) => word.trim()),
    condition: row.condition,
    details_and_examples: row.details_and_examples,
    source_bulletin: row.source_bulletin,
  }));

  await writeFile("./processed_data/bev_tax_rules.seed.json", JSON.stringify(beverageSeed, null, 2));
  console.log(`Saved ${beverageSeed.length} beverage rules to processed_data/bev_tax_rules.seed.json`);
}

async function main() {
  try {
    await mkdir("./processed_data", { recursive: true });
    await convertTaxRates();
    await convertBeverageRules();
  } catch (error) {
    console.error("Error converting CSV files:", error);
  }
}

main();