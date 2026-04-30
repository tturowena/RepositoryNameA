// const { chromium } = require('playwright');

// (async () => {
//   const browser = await chromium.launch({ headless: false }); // Set to true for background execution
//   const page = await browser.newPage();
//   await page.goto('https://github.com/');
//   console.log(await page.title());
//   //await browser.close();
// })();
// -------------------------------------------------
const express = require('express');
const { exec } = require('child_process');
const app = express();
const port = 3000;

app.get('/', (req, res) => {
    res.send(`
        <html>
            <body>
                
                <h1>Playwright Test Runner</h1>
                <button id="runBtn">Run Playwright Test</button>
                <button id="step_1_Btn">Step </button>
                <button id="step_2_8_Btn">Step 2 - 8</button>
                <pre id="output" style="background-color:DodgerBlue;"></pre>
                <script>

                    document.getElementById('runBtn').onclick = async () => {
                        const output = document.getElementById('output');
                        output.textContent = 'Running test...';
                        const response = await fetch('/run-test');
                        const result = await response.text();
                        output.textContent = result;
                    };

                    document.getElementById('step_1_Btn').onclick = async () => {
                        const output = document.getElementById('output');
                        output.textContent = 'Running test...';
                        const response = await fetch('/step_1_Btn');
                        const result = await response.text();
                        output.textContent = result;
                    };

                    document.getElementById('step_2_8_Btn').onclick = async () => {
                        const output = document.getElementById('output');
                        output.textContent = 'Running test...';
                        const response = await fetch('/step_2_8_Btn');
                        const result = await response.text();
                        output.textContent = result;
                    };

                </script>
            </body>
        </html>
    `);
});

app.get('/run-test', (req, res) => {
    // Executes 'npx playwright test' as if run in the terminal
    // exec('npx playwright test', (error, stdout, stderr) => {
        exec('npx playwright test tests/example.spec.js --headed', (error, stdout, stderr) => {
        console.log("Thank You Jesus");
        console.log("error is: " + error);
        console.log("stdout is: " + stdout);
        console.log("stderr is: " + stderr);

        if (error) {
            return res.status(500).send(`Error: ${error.message}\n${stdout}`);
        }        
        res.send("stdout="+stdout || "stderr="+stderr);
    });
});

app.get('/step_1_Btn', (req, res) => {
    // Executes 'npx playwright test' as if run in the terminal
    // exec('npx playwright test', (error, stdout, stderr) => {
        exec('npx playwright test tests/Step1.spec.js --headed', (error, stdout, stderr) => {
        console.log("Thank You Jesus");
        console.log("error is: " + error);
        console.log("stdout is: " + stdout);
        console.log("stderr is: " + stderr);

        if (error) {
            return res.status(500).send(`Error: ${error.message}\n${stdout}`);
        }        
        res.send("stdout="+stdout || "stderr="+stderr);
    });
});

app.get('/step_2_8_Btn', (req, res) => {
    // Executes 'npx playwright test' as if run in the terminal
    // exec('npx playwright test', (error, stdout, stderr) => {
        exec('npx playwright test tests/Step2to8part1.spec.js --headed', (error, stdout, stderr) => {
        console.log("Thank You Jesus");
        console.log("error is: " + error);
        console.log("stdout is: " + stdout);
        console.log("stderr is: " + stderr);

        if (error) {
            return res.status(500).send(`Error: ${error.message}\n${stdout}`);
        }        
        res.send("stdout="+stdout || "stderr="+stderr);
    });
});

app.listen(port, () => console.log(`Server running at http://localhost:${port}`));