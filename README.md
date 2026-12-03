1. Source --> idenify a gov. site publishing tax rates/rules (state, federal, local)

This session used ai (Gemini) to extract data as csv files to use as raw data from both an HTML and PDF file. 

Sources users => 
(PDF file)
https://www.tax.ny.gov/pdf/publications/sales/pub718.pdf

(HTML)
https://www.tax.ny.gov/pubs_and_bulls/tg_bulletins/st/beverages_sold_by_food_stores.htm 


2. Extraction 

The next part, the raw data was moved to a folder <raw_data/>. Then <schemas/> was made where there are two json files containing shcemas derived from the raw data sets. 

Then, <processed_data/> takes the csv files from <raw_data/> and cleans up data types and outpputs valid JSON arrays into two seed.json files for tax_rates and bev_tax_rules. 


3. JSON schemas defined --> blueprints that set the rules for what data must look like in key:value format 

Then, convert.js was made to read each row of the raw data csv files and translate the values into matching the json schema defined. This involved changing string numbers to numeric numbers, turning "True"/"False" into true/false, pip-separating text so keywords are individualized, and keeps leading zeros on the reporting codes. 

convert.js took the blueprints from tax_rates.schema.json and bev_tax_rules.schema.json and it checks the column headers in each csv file to be mapped to a matching JSON value. import statements, promises, and async/await were used so files could carry out its action asynchronously. 

after convert.js was created, I ran npm init in terminal, and I created a package.js. Then I ran npm install csv-parse b/c that is Node.js's built in parser for CSV files. This was able to turn raw csv text into JS objects without hitting errors with breaking down the commas inside quoted notes. 

Two transformation functions were used for converting tax rates and beverage taxability to JSON values. .map() to cast every CSV string into it's JSON schema blueprint and then stringifies the final arrays to save them into the output directory <processed_data/>. Error handling. 
