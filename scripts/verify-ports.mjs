import fs from 'node:fs';

const files = {
  backendEnv: 'backend/.env.example',
  backendCfg: 'backend/src/config/env.ts',
  frontendCfg: 'frontend/vite.config.ts',
  readme: 'README.md',
  installDoc: 'docs/04-guide-installation.md'
};

for (const [k, file] of Object.entries(files)) {
  if (!fs.existsSync(file)) {
    console.error(`[FAIL] missing file: ${file}`);
    process.exit(1);
  }
}

const backendEnv = fs.readFileSync(files.backendEnv, 'utf8');
const backendCfg = fs.readFileSync(files.backendCfg, 'utf8');
const frontendCfg = fs.readFileSync(files.frontendCfg, 'utf8');
const readme = fs.readFileSync(files.readme, 'utf8');
const installDoc = fs.readFileSync(files.installDoc, 'utf8');

function mustContain(content, pattern, label) {
  if (!pattern.test(content)) {
    console.error(`[FAIL] ${label}`);
    process.exit(1);
  }
}

mustContain(frontendCfg, /port:\s*5174/, 'frontend vite port must be 5174');
mustContain(frontendCfg, /strictPort:\s*true/, 'frontend strictPort must be true');
mustContain(backendCfg, /port:\s*Number\(process\.env\.PORT \?\? 4000\)/, 'backend API default port must be 4000');
mustContain(backendCfg, /corsOrigin:\s*process\.env\.CORS_ORIGIN \?\? "http:\/\/localhost:5174"/, 'backend CORS default must target frontend 5174');
mustContain(backendEnv, /^PORT=4000$/m, '.env backend PORT must be 4000');
mustContain(backendEnv, /^CORS_ORIGIN="http:\/\/localhost:5174"$/m, '.env CORS_ORIGIN must be frontend 5174');
mustContain(backendEnv, /localhost:5432/, 'DATABASE_URL must target PostgreSQL port 5432');

mustContain(readme, /Frontend:\s*`http:\/\/localhost:5174`/, 'README frontend port section mismatch');
mustContain(readme, /Backend API:\s*`http:\/\/localhost:4000`/, 'README backend port section mismatch');
mustContain(readme, /PostgreSQL:\s*`localhost:5432`/, 'README database port section mismatch');

mustContain(installDoc, /PostgreSQL:\s*`localhost:5432`/, 'installation doc must mention DB port 5432');
mustContain(installDoc, /Backend API:\s*`http:\/\/localhost:4000`/, 'installation doc must mention API port 4000');
mustContain(installDoc, /Frontend:\s*`http:\/\/localhost:5174`/, 'installation doc must mention frontend port 5174');


console.log('Port configuration verification passed.');
