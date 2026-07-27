#!/usr/bin/env bash
# ============================================================
# PROJECT HEALTH CHECK — Manuel çalıştırılır
# Projenin genel sağlığını sürekli izlemek için kullanın
# 
# Kullanım:
#   bash Hooks/check-project.sh          (tam kontrol)
#   bash Hooks/check-project.sh --quick  (hızlı kontrol)
# ============================================================

set -e

RED='\033[0;31m'
YELLOW='\033[1;33m'
GREEN='\033[0;32m'
CYAN='\033[0;36m'
BLUE='\033[0;34m'
MAGENTA='\033[0;35m'
BOLD='\033[1m'
NC='\033[0m'

PASS="✅"
FAIL="❌"
WARN="⚠️"
INFO="ℹ️"

QUICK_MODE=false
if [ "$1" = "--quick" ]; then
  QUICK_MODE=true
fi

ERRORS=0
WARNINGS=0
CHECKS_PASSED=0
START_TIME=$(date +%s)

echo ""
echo -e "${BOLD}${MAGENTA}╔══════════════════════════════════════════╗${NC}"
echo -e "${BOLD}${MAGENTA}║   KİŞİSEL FİNANS TAKİP — PROJE SAĞLIK   ║${NC}"
echo -e "${BOLD}${MAGENTA}║              KONTROLÜ                     ║${NC}"
echo -e "${BOLD}${MAGENTA}╚══════════════════════════════════════════╝${NC}"
echo ""
[ "$QUICK_MODE" = true ] && echo -e "  ${INFO} Hızlı mod aktif." || echo -e "  ${INFO} Tam kontrol modu."
echo -e "  ${INFO} Tarih: $(date '+%Y-%m-%d %H:%M:%S')"
echo ""

# ─────────────────────────────────────────────────────
# 1. PROJE YAPISI KONTROLÜ
# ─────────────────────────────────────────────────────
echo -e "${BOLD}${CYAN}━━━ [1] PROJE YAPISI ━━━━━━━━━━━━━━━━━━━━━━${NC}"

check_path() {
  local path=$1
  local description=$2
  local required=${3:-true}
  if [ -e "$path" ]; then
    echo -e "  ${PASS} $description — ${BLUE}$path${NC}"
    CHECKS_PASSED=$((CHECKS_PASSED + 1))
  else
    if [ "$required" = "true" ]; then
      echo -e "  ${FAIL} ${RED}Eksik (zorunlu): $description — $path${NC}"
      ERRORS=$((ERRORS + 1))
    else
      echo -e "  ${WARN} ${YELLOW}Eksik (opsiyonel): $description — $path${NC}"
      WARNINGS=$((WARNINGS + 1))
    fi
  fi
}

check_path "src/components" "Components dizini"
check_path "src/components/ui" "UI bileşenler dizini (shadcn)"
check_path "src/data/dummyData.js" "Dummy data dosyası"
check_path "src/lib/utils.js" "Utils yardımcı dosyası"
check_path "src/App.jsx" "Ana App bileşeni"
check_path "src/main.jsx" "React entry point"
check_path "src/index.css" "Global CSS"
check_path "package.json" "package.json"
check_path "package-lock.json" "package-lock.json"
check_path "vite.config.js" "Vite yapılandırması"
check_path "jsconfig.json" "jsconfig.json (@ alias)"
check_path "components.json" "shadcn components.json"
check_path ".gitignore" ".gitignore"
check_path "node_modules" "node_modules (bağımlılıklar)"
check_path "Hooks/RULES.md" "Proje kuralları" false
check_path ".env.example" ".env.example şablonu" false
echo ""

# ─────────────────────────────────────────────────────
# 2. BAĞIMLILIK KONTROLÜ
# ─────────────────────────────────────────────────────
echo -e "${BOLD}${CYAN}━━━ [2] BAĞIMLILIKLAR ━━━━━━━━━━━━━━━━━━━━━${NC}"

check_package() {
  local pkg=$1
  local type=${2:-"prod"}
  
  if [ "$type" = "dev" ]; then
    if node -e "const p=require('./package.json'); process.exit(p.devDependencies && p.devDependencies['$pkg'] ? 0 : 1)" 2>/dev/null; then
      echo -e "  ${PASS} [dev] $pkg"
      CHECKS_PASSED=$((CHECKS_PASSED + 1))
    else
      echo -e "  ${FAIL} ${RED}[dev] Eksik bağımlılık: $pkg${NC}"
      ERRORS=$((ERRORS + 1))
    fi
  else
    if node -e "const p=require('./package.json'); process.exit(p.dependencies && p.dependencies['$pkg'] ? 0 : 1)" 2>/dev/null; then
      echo -e "  ${PASS} [dep] $pkg"
      CHECKS_PASSED=$((CHECKS_PASSED + 1))
    else
      echo -e "  ${FAIL} ${RED}[dep] Eksik bağımlılık: $pkg${NC}"
      ERRORS=$((ERRORS + 1))
    fi
  fi
}

check_package "react"
check_package "react-dom"
check_package "recharts"
check_package "framer-motion"
check_package "lucide-react"
check_package "clsx"
check_package "tailwind-merge"
check_package "vite" "dev"
check_package "tailwindcss" "dev"
check_package "@tailwindcss/vite" "dev"
echo ""

# ─────────────────────────────────────────────────────
# 3. KRİTİK BİLEŞEN KONTROLLERI
# ─────────────────────────────────────────────────────
echo -e "${BOLD}${CYAN}━━━ [3] REACT BİLEŞENLER ━━━━━━━━━━━━━━━━━━${NC}"

COMPONENTS=(
  "src/components/SummaryCards.jsx:Özet kart bileşeni"
  "src/components/TransactionForm.jsx:İşlem formu bileşeni"
  "src/components/TransactionList.jsx:İşlem listesi bileşeni"
  "src/components/ExpenseIncomeChart.jsx:Pasta grafik bileşeni"
  "src/components/ui/finance-card.jsx:FinanceCard (21st.dev)"
  "src/components/ui/card.jsx:Shadcn Card"
  "src/components/ui/button.jsx:Shadcn Button"
  "src/components/ui/input.jsx:Shadcn Input"
  "src/components/ui/label.jsx:Shadcn Label"
  "src/components/ui/table.jsx:Shadcn Table"
)

for entry in "${COMPONENTS[@]}"; do
  path="${entry%%:*}"
  desc="${entry##*:}"
  if [ -f "$path" ]; then
    # Boş dosya kontrolü
    if [ -s "$path" ]; then
      echo -e "  ${PASS} $desc — ${BLUE}$path${NC}"
      CHECKS_PASSED=$((CHECKS_PASSED + 1))
    else
      echo -e "  ${WARN} ${YELLOW}Boş dosya: $desc — $path${NC}"
      WARNINGS=$((WARNINGS + 1))
    fi
  else
    echo -e "  ${FAIL} ${RED}Eksik: $desc — $path${NC}"
    ERRORS=$((ERRORS + 1))
  fi
done
echo ""

# ─────────────────────────────────────────────────────
# 4. UYUMLULUK KONTROLLERI
# ─────────────────────────────────────────────────────
echo -e "${BOLD}${CYAN}━━━ [4] UYUMLULUK KONTROLLERI ━━━━━━━━━━━━━${NC}"

# Tailwind v4 kontrolü — @import "tailwindcss" olmalı (v4 sözdizimi)
if grep -q '@import "tailwindcss"' src/index.css 2>/dev/null || grep -q "@import 'tailwindcss'" src/index.css 2>/dev/null; then
  echo -e "  ${PASS} Tailwind CSS v4 sözdizimi — src/index.css"
  CHECKS_PASSED=$((CHECKS_PASSED + 1))
else
  echo -e "  ${FAIL} ${RED}HATA: src/index.css Tailwind v4 import içermiyor!${NC}"
  echo -e "       ${RED}→ @import \"tailwindcss\"; satırı gerekli.${NC}"
  ERRORS=$((ERRORS + 1))
fi

# Vite @ alias kontrolü
if grep -q '"@/*"' jsconfig.json 2>/dev/null || grep -q "@/*" jsconfig.json 2>/dev/null; then
  echo -e "  ${PASS} jsconfig.json @ alias tanımlı"
  CHECKS_PASSED=$((CHECKS_PASSED + 1))
else
  echo -e "  ${FAIL} ${RED}HATA: jsconfig.json'da @ alias eksik!${NC}"
  ERRORS=$((ERRORS + 1))
fi

# vite.config.js alias kontrolü
if grep -q '@tailwindcss/vite' vite.config.js 2>/dev/null; then
  echo -e "  ${PASS} vite.config.js Tailwind plugin aktif"
  CHECKS_PASSED=$((CHECKS_PASSED + 1))
else
  echo -e "  ${FAIL} ${RED}HATA: vite.config.js'de @tailwindcss/vite plugin eksik!${NC}"
  ERRORS=$((ERRORS + 1))
fi

# Class component kullanım taraması
echo -e "  ${INFO} Class component taraması..."
CLASS_COUNT=$(grep -rl "extends\s*React\.Component\|extends\s*Component" src/ --include="*.jsx" --include="*.js" 2>/dev/null | wc -l | tr -d ' ')
if [ "$CLASS_COUNT" -gt 0 ]; then
  echo -e "  ${WARN} ${YELLOW}$CLASS_COUNT dosyada class component bulundu! (RULES.md §2.1)${NC}"
  WARNINGS=$((WARNINGS + 1))
else
  echo -e "  ${PASS} Class component kullanımı yok."
  CHECKS_PASSED=$((CHECKS_PASSED + 1))
fi

# ESM modül kontrolü (require() kullanımı)
REQUIRE_COUNT=$(grep -rl "require(" src/ --include="*.jsx" --include="*.js" 2>/dev/null | wc -l | tr -d ' ')
if [ "$REQUIRE_COUNT" -gt 0 ]; then
  echo -e "  ${WARN} ${YELLOW}$REQUIRE_COUNT dosyada require() kullanılıyor! ESM projesi — import kullanın.${NC}"
  WARNINGS=$((WARNINGS + 1))
else
  echo -e "  ${PASS} require() kullanımı yok — ESM uyumlu."
  CHECKS_PASSED=$((CHECKS_PASSED + 1))
fi
echo ""

# ─────────────────────────────────────────────────────
# 5. GÜVENLİK TARAMASI
# ─────────────────────────────────────────────────────
echo -e "${BOLD}${CYAN}━━━ [5] GÜVENLİK ━━━━━━━━━━━━━━━━━━━━━━━━━━${NC}"

# .env dosya kontrolü
if [ -f ".env" ]; then
  echo -e "  ${WARN} ${YELLOW}.env dosyası mevcut — .gitignore'da olduğundan emin olun!${NC}"
  if grep -q "^\.env$" .gitignore 2>/dev/null || grep -q "^\.env" .gitignore 2>/dev/null; then
    echo -e "       ${GREEN}→ .gitignore'da kayıtlı. Güvenli.${NC}"
    CHECKS_PASSED=$((CHECKS_PASSED + 1))
  else
    echo -e "       ${RED}→ .gitignore'da YOK! Hemen ekleyin!${NC}"
    ERRORS=$((ERRORS + 1))
  fi
else
  echo -e "  ${PASS} .env dosyası yok — güvenli."
  CHECKS_PASSED=$((CHECKS_PASSED + 1))
fi

# node_modules .gitignore'da mı?
if grep -q "node_modules" .gitignore 2>/dev/null; then
  echo -e "  ${PASS} node_modules .gitignore'da kayıtlı."
  CHECKS_PASSED=$((CHECKS_PASSED + 1))
else
  echo -e "  ${FAIL} ${RED}HATA: node_modules .gitignore'da değil!${NC}"
  ERRORS=$((ERRORS + 1))
fi

# dist .gitignore'da mı?
if grep -q "^dist" .gitignore 2>/dev/null || grep -q "^/dist" .gitignore 2>/dev/null; then
  echo -e "  ${PASS} dist/ .gitignore'da kayıtlı."
  CHECKS_PASSED=$((CHECKS_PASSED + 1))
else
  echo -e "  ${WARN} ${YELLOW}dist/ .gitignore'da değil!${NC}"
  WARNINGS=$((WARNINGS + 1))
fi
echo ""

# ─────────────────────────────────────────────────────
# 6. BUILD TESTİ (tam modda)
# ─────────────────────────────────────────────────────
if [ "$QUICK_MODE" = false ]; then
  echo -e "${BOLD}${CYAN}━━━ [6] BUILD TESTİ ━━━━━━━━━━━━━━━━━━━━━━━${NC}"
  echo -e "  ${INFO} npm run build çalıştırılıyor..."

  BUILD_OUTPUT=$(npm run build 2>&1) || true
  BUILD_EXIT=$?

  if [ $BUILD_EXIT -ne 0 ]; then
    echo -e "  ${FAIL} ${RED}Build başarısız!${NC}"
    echo ""
    echo -e "${RED}--- Hata Detayı (son 15 satır) ---${NC}"
    echo "$BUILD_OUTPUT" | tail -15
    echo -e "${RED}----------------------------------${NC}"
    ERRORS=$((ERRORS + 1))
  else
    echo -e "  ${PASS} Build başarılı!"
    CHECKS_PASSED=$((CHECKS_PASSED + 1))

    if echo "$BUILD_OUTPUT" | grep -q "chunks are larger than 500"; then
      echo -e "  ${WARN} ${YELLOW}Bazı chunk'lar 500 KB'ı aşıyor.${NC}"
      WARNINGS=$((WARNINGS + 1))
    fi

    if [ -d "dist" ]; then
      DIST_SIZE=$(du -sh dist/ | cut -f1)
      echo -e "  ${INFO} Build boyutu: ${BOLD}$DIST_SIZE${NC}"
    fi
  fi
  echo ""
else
  echo -e "${BOLD}${CYAN}━━━ [6] BUILD TESTİ ━━━━━━━━━━━━━━━━━━━━━━━${NC}"
  echo -e "  ${INFO} Hızlı modda build atlandı. Tam test için: bash Hooks/check-project.sh"
  echo ""
fi

# ─────────────────────────────────────────────────────
# SONUÇ RAPORU
# ─────────────────────────────────────────────────────
END_TIME=$(date +%s)
DURATION=$((END_TIME - START_TIME))
TOTAL_CHECKS=$((CHECKS_PASSED + ERRORS + WARNINGS))

echo -e "${BOLD}${MAGENTA}╔══════════════════════════════════════════╗${NC}"
echo -e "${BOLD}${MAGENTA}║              SAĞLIK RAPORU               ║${NC}"
echo -e "${BOLD}${MAGENTA}╚══════════════════════════════════════════╝${NC}"
echo ""
echo -e "  ${INFO} Süre: ${DURATION}s | Toplam Kontrol: $TOTAL_CHECKS"
echo -e "  ${PASS} Geçen: ${GREEN}$CHECKS_PASSED${NC}"
echo -e "  ${WARN} Uyarı: ${YELLOW}$WARNINGS${NC}"
echo -e "  ${FAIL} Hata:  ${RED}$ERRORS${NC}"
echo ""

# Skor hesapla
if [ $TOTAL_CHECKS -gt 0 ]; then
  SCORE=$(( (CHECKS_PASSED * 100) / TOTAL_CHECKS ))
  if [ $SCORE -ge 90 ]; then
    echo -e "  🌟 ${GREEN}${BOLD}Proje Skoru: $SCORE/100 — Mükemmel!${NC}"
  elif [ $SCORE -ge 70 ]; then
    echo -e "  📊 ${YELLOW}${BOLD}Proje Skoru: $SCORE/100 — İyi, iyileştirme mümkün.${NC}"
  else
    echo -e "  📉 ${RED}${BOLD}Proje Skoru: $SCORE/100 — Acil düzeltme gerekiyor!${NC}"
  fi
fi
echo ""

if [ $ERRORS -gt 0 ]; then
  echo -e "  ${FAIL} ${RED}${BOLD}$ERRORS kritik sorun bulundu. Lütfen düzeltin.${NC}"
  echo -e "  Detaylar için: ${CYAN}Hooks/RULES.md${NC}"
  echo ""
  exit 1
elif [ $WARNINGS -gt 0 ]; then
  echo -e "  ${WARN} ${YELLOW}$WARNINGS uyarı var — incelemeniz önerilir.${NC}"
  echo ""
  exit 0
else
  echo -e "  🎉 ${GREEN}${BOLD}Proje mükemmel durumda!${NC}"
  echo ""
  exit 0
fi
