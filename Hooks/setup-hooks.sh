#!/usr/bin/env bash
# ============================================================
# SETUP-HOOKS.SH — Git hook'larını projeye kurar (macOS/Linux)
# 
# Kullanım:
#   bash Hooks/setup-hooks.sh
# ============================================================

set -e

RED='\033[0;31m'
YELLOW='\033[1;33m'
GREEN='\033[0;32m'
CYAN='\033[0;36m'
BOLD='\033[1m'
NC='\033[0m'

echo ""
echo -e "${BOLD}${CYAN}╔════════════════════════════════════════╗${NC}"
echo -e "${BOLD}${CYAN}║     GIT HOOK KURULUMU BAŞLIYOR...      ║${NC}"
echo -e "${BOLD}${CYAN}╚════════════════════════════════════════╝${NC}"
echo ""

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
GIT_HOOKS_DIR="$(git rev-parse --show-toplevel)/.git/hooks"

if [ ! -d "$GIT_HOOKS_DIR" ]; then
  mkdir -p "$GIT_HOOKS_DIR"
fi

install_hook() {
  local hook_name=$1
  local src="$SCRIPT_DIR/$hook_name"
  local dest="$GIT_HOOKS_DIR/$hook_name"

  if [ ! -f "$src" ]; then
    echo -e "  ⚠️  ${YELLOW}$hook_name bulunamadı: $src${NC}"
    return
  fi

  # Mevcut hook'u yedekle
  if [ -f "$dest" ]; then
    backup="${dest}.backup_$(date '+%Y%m%d_%H%M%S')"
    cp "$dest" "$backup"
    echo -e "  ⚠️  ${YELLOW}Mevcut hook yedeklendi: $backup${NC}"
  fi

  cp "$src" "$dest"
  chmod +x "$dest"
  echo -e "  ✅ ${GREEN}$hook_name kuruldu + çalıştırılabilir yapıldı.${NC}"
}

install_hook "pre-commit"
install_hook "commit-msg"
install_hook "pre-push"

echo ""
echo -e "${GREEN}${BOLD}Hook'lar başarıyla kuruldu!${NC}"
echo ""
echo -e "📋 Kurulu hook'lar:"
echo -e "   • ${BOLD}pre-commit${NC}  — Commit öncesi kod kalite kontrolü"
echo -e "   • ${BOLD}commit-msg${NC}  — Commit mesajı format doğrulaması"
echo -e "   • ${BOLD}pre-push${NC}    — Push öncesi build + lint + güvenlik kontrolü"
echo ""
echo -e "🔍 Manuel proje kontrolü için:"
echo -e "   ${CYAN}bash Hooks/check-project.sh${NC}          (tam kontrol)"
echo -e "   ${CYAN}bash Hooks/check-project.sh --quick${NC}  (hızlı kontrol)"
echo ""
