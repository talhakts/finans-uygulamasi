/**
 * check-project.mjs
 * Proje sağlık kontrolü — Node.js ile çalışır (cross-platform)
 * 
 * Kullanım:
 *   node Hooks/check-project.mjs          (tam kontrol)
 *   node Hooks/check-project.mjs --quick  (build atlanır)
 */

import { existsSync, readFileSync, statSync, readdirSync } from 'fs';
import { execSync } from 'child_process';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = join(__dirname, '..');

const QUICK = process.argv.includes('--quick');

// ── Renkler ──────────────────────────────────────────────
const c = {
  red:    (s) => `\x1b[31m${s}\x1b[0m`,
  yellow: (s) => `\x1b[33m${s}\x1b[0m`,
  green:  (s) => `\x1b[32m${s}\x1b[0m`,
  cyan:   (s) => `\x1b[36m${s}\x1b[0m`,
  magenta:(s) => `\x1b[35m${s}\x1b[0m`,
  bold:   (s) => `\x1b[1m${s}\x1b[0m`,
};

const PASS = '✅';
const FAIL = '❌';
const WARN = '⚠️ ';
const INFO = 'ℹ️ ';

let errors   = 0;
let warnings = 0;
let passed   = 0;

const startTime = Date.now();

function checkPath(relPath, description, required = true) {
  const full = join(ROOT, relPath);
  if (existsSync(full)) {
    console.log(`  ${PASS} ${description} — ${c.cyan(relPath)}`);
    passed++;
  } else {
    if (required) {
      console.log(`  ${FAIL} ${c.red('Eksik (zorunlu): ' + description + ' — ' + relPath)}`);
      errors++;
    } else {
      console.log(`  ${WARN} ${c.yellow('Eksik (opsiyonel): ' + description + ' — ' + relPath)}`);
      warnings++;
    }
  }
}

function run(cmd, opts = {}) {
  try {
    return { ok: true, out: execSync(cmd, { cwd: ROOT, encoding: 'utf8', stdio: 'pipe', ...opts }) };
  } catch (e) {
    return { ok: false, out: e.stdout || '', err: e.stderr || e.message };
  }
}

// ─────────────────────────────────────────────────────────────
console.log('');
console.log(c.bold(c.magenta('╔══════════════════════════════════════════╗')));
console.log(c.bold(c.magenta('║   KİŞİSEL FİNANS TAKİP — PROJE SAĞLIK   ║')));
console.log(c.bold(c.magenta('║              KONTROLÜ                     ║')));
console.log(c.bold(c.magenta('╚══════════════════════════════════════════╝')));
console.log('');
console.log(`  ${INFO} ${QUICK ? 'Hızlı mod (build atlanır)' : 'Tam kontrol modu'}`);
console.log(`  ${INFO} Tarih: ${new Date().toLocaleString('tr-TR')}`);
console.log('');

// ─── 1. PROJE YAPISI ─────────────────────────────────────────
console.log(c.bold(c.cyan('━━━ [1] PROJE YAPISI ━━━━━━━━━━━━━━━━━━━━━━')));
checkPath('src/components', 'Components dizini');
checkPath('src/components/ui', 'UI bileşenler dizini (shadcn)');
checkPath('src/data/dummyData.js', 'Dummy data dosyası');
checkPath('src/lib/utils.js', 'Utils yardımcı dosyası');
checkPath('src/App.jsx', 'Ana App bileşeni');
checkPath('src/main.jsx', 'React entry point');
checkPath('src/index.css', 'Global CSS');
checkPath('package.json', 'package.json');
checkPath('package-lock.json', 'package-lock.json');
checkPath('vite.config.js', 'Vite yapılandırması');
checkPath('jsconfig.json', 'jsconfig.json (@ alias)');
checkPath('components.json', 'Shadcn components.json');
checkPath('.gitignore', '.gitignore');
checkPath('node_modules', 'node_modules (bağımlılıklar)');
checkPath('Hooks/RULES.md', 'Proje kuralları', false);
console.log('');

// ─── 2. BAĞIMLILIKLAR ────────────────────────────────────────
console.log(c.bold(c.cyan('━━━ [2] BAĞIMLILIKLAR ━━━━━━━━━━━━━━━━━━━━━')));

const pkgPath = join(ROOT, 'package.json');
let pkg = {};
try { pkg = JSON.parse(readFileSync(pkgPath, 'utf8')); } catch {}

const requiredDeps = [
  ['react', 'prod'],
  ['react-dom', 'prod'],
  ['recharts', 'prod'],
  ['framer-motion', 'prod'],
  ['lucide-react', 'prod'],
  ['clsx', 'prod'],
  ['tailwind-merge', 'prod'],
  ['vite', 'dev'],
  ['tailwindcss', 'dev'],
  ['@tailwindcss/vite', 'dev'],
];

for (const [dep, type] of requiredDeps) {
  const section = type === 'dev' ? pkg.devDependencies : pkg.dependencies;
  if (section && section[dep]) {
    console.log(`  ${PASS} [${type}] ${dep} — ${c.cyan(section[dep])}`);
    passed++;
  } else {
    console.log(`  ${FAIL} ${c.red('[' + type + '] Eksik bağımlılık: ' + dep)}`);
    errors++;
  }
}
console.log('');

// ─── 3. REACT BİLEŞENLER ─────────────────────────────────────
console.log(c.bold(c.cyan('━━━ [3] REACT BİLEŞENLER ━━━━━━━━━━━━━━━━━━')));
const components = [
  ['src/components/SummaryCards.jsx', 'Özet kart bileşeni'],
  ['src/components/TransactionForm.jsx', 'İşlem formu bileşeni'],
  ['src/components/TransactionList.jsx', 'İşlem listesi bileşeni'],
  ['src/components/ExpenseIncomeChart.jsx', 'Pasta grafik bileşeni'],
  ['src/components/ui/finance-card.jsx', 'FinanceCard (21st.dev)'],
  ['src/components/ui/card.jsx', 'Shadcn Card'],
  ['src/components/ui/button.jsx', 'Shadcn Button'],
  ['src/components/ui/input.jsx', 'Shadcn Input'],
  ['src/components/ui/table.jsx', 'Shadcn Table'],
];
for (const [rel, desc] of components) {
  const full = join(ROOT, rel);
  if (existsSync(full)) {
    const size = statSync(full).size;
    if (size === 0) {
      console.log(`  ${WARN} ${c.yellow('Boş dosya: ' + desc + ' — ' + rel)}`);
      warnings++;
    } else {
      console.log(`  ${PASS} ${desc} — ${c.cyan(rel)}`);
      passed++;
    }
  } else {
    console.log(`  ${FAIL} ${c.red('Eksik: ' + desc + ' — ' + rel)}`);
    errors++;
  }
}
console.log('');

// ─── 4. UYUMLULUK ────────────────────────────────────────────
console.log(c.bold(c.cyan('━━━ [4] UYUMLULUK KONTROLLERI ━━━━━━━━━━━━━')));

// Tailwind v4 kontrolü
const cssPath = join(ROOT, 'src/index.css');
if (existsSync(cssPath)) {
  const cssContent = readFileSync(cssPath, 'utf8');
  if (cssContent.includes('@import "tailwindcss"') || cssContent.includes("@import 'tailwindcss'")) {
    console.log(`  ${PASS} Tailwind CSS v4 sözdizimi — src/index.css`);
    passed++;
  } else {
    console.log(`  ${FAIL} ${c.red('HATA: src/index.css Tailwind v4 @import içermiyor!')}`);
    errors++;
  }
}

// jsconfig @ alias
const jsconfigPath = join(ROOT, 'jsconfig.json');
if (existsSync(jsconfigPath)) {
  const jsc = readFileSync(jsconfigPath, 'utf8');
  if (jsc.includes('@/*')) {
    console.log(`  ${PASS} jsconfig.json @ alias tanımlı`);
    passed++;
  } else {
    console.log(`  ${FAIL} ${c.red('HATA: jsconfig.json @ alias eksik!')}`);
    errors++;
  }
}

// vite.config.js tailwind plugin
const viteCfgPath = join(ROOT, 'vite.config.js');
if (existsSync(viteCfgPath)) {
  const viteContent = readFileSync(viteCfgPath, 'utf8');
  if (viteContent.includes('@tailwindcss/vite')) {
    console.log(`  ${PASS} vite.config.js Tailwind plugin aktif`);
    passed++;
  } else {
    console.log(`  ${FAIL} ${c.red('HATA: vite.config.js @tailwindcss/vite plugin eksik!')}`);
    errors++;
  }
}

// Class component taraması
function scanDir(dir, pattern) {
  let hits = [];
  if (!existsSync(dir)) return hits;
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const full = join(dir, entry.name);
    if (entry.isDirectory() && entry.name !== 'node_modules') {
      hits = hits.concat(scanDir(full, pattern));
    } else if (entry.isFile() && (entry.name.endsWith('.jsx') || entry.name.endsWith('.js'))) {
      const content = readFileSync(full, 'utf8');
      if (pattern.test(content)) hits.push(full.replace(ROOT + '\\', '').replace(ROOT + '/', ''));
    }
  }
  return hits;
}

const classComponents = scanDir(join(ROOT, 'src'), /extends\s+(React\.Component|Component)/);
if (classComponents.length > 0) {
  console.log(`  ${WARN} ${c.yellow(classComponents.length + ' dosyada class component bulundu! (RULES.md §2.1)')}`);
  classComponents.forEach(f => console.log(`       ${c.yellow('→ ' + f)}`));
  warnings++;
} else {
  console.log(`  ${PASS} Class component kullanımı yok.`);
  passed++;
}

// require() kontrolü
const requireFiles = scanDir(join(ROOT, 'src'), /\brequire\s*\(/);
if (requireFiles.length > 0) {
  console.log(`  ${WARN} ${c.yellow(requireFiles.length + ' dosyada require() kullanılıyor! ESM projesi — import kullanın.')}`);
  warnings++;
} else {
  console.log(`  ${PASS} require() kullanımı yok — ESM uyumlu.`);
  passed++;
}
console.log('');

// ─── 5. GÜVENLİK ─────────────────────────────────────────────
console.log(c.bold(c.cyan('━━━ [5] GÜVENLİK ━━━━━━━━━━━━━━━━━━━━━━━━━━')));

const gitignorePath = join(ROOT, '.gitignore');
const gitignoreContent = existsSync(gitignorePath) ? readFileSync(gitignorePath, 'utf8') : '';

// .env dosyası kontrolü
if (existsSync(join(ROOT, '.env'))) {
  if (gitignoreContent.includes('.env')) {
    console.log(`  ${PASS} .env mevcut ama .gitignore'da kayıtlı — güvenli.`);
    passed++;
  } else {
    console.log(`  ${FAIL} ${c.red('.env dosyası .gitignore\'da değil! Hemen ekleyin!')}`);
    errors++;
  }
} else {
  console.log(`  ${PASS} .env dosyası yok — güvenli.`);
  passed++;
}

const gitignoreChecks = [
  ['node_modules', 'node_modules .gitignore\'da kayıtlı'],
  ['dist', 'dist/ .gitignore\'da kayıtlı'],
  ['.env', '.env .gitignore\'da kayıtlı'],
];
for (const [pattern, desc] of gitignoreChecks) {
  if (gitignoreContent.includes(pattern)) {
    console.log(`  ${PASS} ${desc}`);
    passed++;
  } else {
    console.log(`  ${WARN} ${c.yellow(pattern + ' .gitignore\'da bulunamadı!')}`);
    warnings++;
  }
}
console.log('');

// ─── 6. BUILD TESTİ ──────────────────────────────────────────
console.log(c.bold(c.cyan('━━━ [6] BUILD TESTİ ━━━━━━━━━━━━━━━━━━━━━━━')));
if (!QUICK) {
  console.log(`  ${INFO} npm run build çalıştırılıyor...`);
  const build = run('npm run build');
  if (build.ok) {
    console.log(`  ${PASS} Build başarılı!`);
    passed++;
    if ((build.out + build.err).includes('chunks are larger than 500')) {
      console.log(`  ${WARN} ${c.yellow('Bazı chunk\'lar 500 KB\'ı aşıyor. Code-splitting değerlendirin.')}`);
      warnings++;
    }
  } else {
    console.log(`  ${FAIL} ${c.red('Build başarısız!')}`);
    const errOut = (build.out + '\n' + build.err).trim().split('\n').slice(-15).join('\n');
    console.log(c.red('\n--- Hata Detayı ---\n' + errOut + '\n-------------------'));
    errors++;
  }
} else {
  console.log(`  ${INFO} Hızlı modda build atlandı. Tam test: node Hooks/check-project.mjs`);
}
console.log('');

// ─── SONUÇ ───────────────────────────────────────────────────
const duration = ((Date.now() - startTime) / 1000).toFixed(1);
const total = passed + errors + warnings;
const score = total > 0 ? Math.round((passed / total) * 100) : 0;

console.log(c.bold(c.magenta('╔══════════════════════════════════════════╗')));
console.log(c.bold(c.magenta('║              SAĞLIK RAPORU               ║')));
console.log(c.bold(c.magenta('╚══════════════════════════════════════════╝')));
console.log('');
console.log(`  ${INFO} Süre: ${duration}s | Toplam Kontrol: ${total}`);
console.log(`  ${PASS} Geçen: ${c.green(passed)}`);
console.log(`  ${WARN} Uyarı: ${c.yellow(warnings)}`);
console.log(`  ${FAIL} Hata:  ${c.red(errors)}`);
console.log('');

if (score >= 90) {
  console.log(`  🌟 ${c.green(c.bold('Proje Skoru: ' + score + '/100 — Mükemmel!'))}`);
} else if (score >= 70) {
  console.log(`  📊 ${c.yellow(c.bold('Proje Skoru: ' + score + '/100 — İyi, iyileştirme mümkün.'))}`);
} else {
  console.log(`  📉 ${c.red(c.bold('Proje Skoru: ' + score + '/100 — Acil düzeltme gerekiyor!'))}`);
}
console.log('');

if (errors > 0) {
  console.log(`  ${FAIL} ${c.red(c.bold(errors + ' kritik sorun bulundu. Lütfen düzeltin.'))}`);
  console.log(`  Detaylar için: ${c.cyan('Hooks/RULES.md')}`);
  console.log('');
  process.exit(1);
} else if (warnings > 0) {
  console.log(`  ${WARN} ${c.yellow(warnings + ' uyarı var — incelemeniz önerilir.')}`);
  console.log('');
  process.exit(0);
} else {
  console.log(`  🎉 ${c.green(c.bold('Proje mükemmel durumda!'))}`);
  console.log('');
  process.exit(0);
}
