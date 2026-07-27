# ============================================================
# SETUP-HOOKS.PS1 — Git hook'larını projeye kurar (Windows)
# 
# Kullanım: PowerShell'de çalıştırın:
#   .\Hooks\setup-hooks.ps1
# ============================================================

$ErrorActionPreference = "Stop"

$RED    = "`e[31m"
$GREEN  = "`e[32m"
$YELLOW = "`e[33m"
$CYAN   = "`e[36m"
$BOLD   = "`e[1m"
$NC     = "`e[0m"

Write-Host ""
Write-Host "${BOLD}${CYAN}╔════════════════════════════════════════╗${NC}"
Write-Host "${BOLD}${CYAN}║     GIT HOOK KURULUMU BAŞLIYOR...      ║${NC}"
Write-Host "${BOLD}${CYAN}╚════════════════════════════════════════╝${NC}"
Write-Host ""

# Git repo olup olmadığını kontrol et
if (-not (Test-Path ".git")) {
    Write-Host "${RED}❌ HATA: Bu dizin bir Git repository değil!${NC}"
    Write-Host "   Önce 'git init' veya 'git clone' çalıştırın."
    exit 1
}

$HooksSource = Join-Path $PSScriptRoot ""
$HooksDest   = Join-Path (Get-Location) ".git\hooks"

# .git/hooks dizinini oluştur (yoksa)
if (-not (Test-Path $HooksDest)) {
    New-Item -ItemType Directory -Path $HooksDest | Out-Null
}

# Kopyalanacak hook'lar
$Hooks = @("pre-commit", "commit-msg", "pre-push")

foreach ($hook in $Hooks) {
    $src  = Join-Path $HooksSource $hook
    $dest = Join-Path $HooksDest $hook

    if (Test-Path $src) {
        # Mevcut hook'u yedekle
        if (Test-Path $dest) {
            $backup = "$dest.backup_$(Get-Date -Format 'yyyyMMdd_HHmmss')"
            Copy-Item $dest $backup
            Write-Host "  ⚠️  ${YELLOW}Mevcut hook yedeklendi: $backup${NC}"
        }

        Copy-Item $src $dest -Force
        Write-Host "  ✅ ${GREEN}$hook kuruldu: $dest${NC}"
    } else {
        Write-Host "  ⚠️  ${YELLOW}$hook bulunamadı: $src${NC}"
    }
}

Write-Host ""
Write-Host "${GREEN}${BOLD}Hook'lar başarıyla kuruldu!${NC}"
Write-Host ""
Write-Host "ℹ️  ${CYAN}Not: Git for Windows ile bash hook'ları desteklenir.${NC}"
Write-Host "   Git bash yüklü değilse https://git-scm.com/downloads adresinden indirin."
Write-Host ""
Write-Host "📋 Kurulu hook'lar:"
Write-Host "   • ${BOLD}pre-commit${NC}  — Commit öncesi kod kalite kontrolü"
Write-Host "   • ${BOLD}commit-msg${NC}  — Commit mesajı format doğrulaması"
Write-Host "   • ${BOLD}pre-push${NC}    — Push öncesi build + lint + güvenlik kontrolü"
Write-Host ""
Write-Host "🔍 Manuel proje kontrolü için:"
Write-Host "   ${CYAN}bash Hooks/check-project.sh${NC}          (tam kontrol)"
Write-Host "   ${CYAN}bash Hooks/check-project.sh --quick${NC}  (hızlı kontrol)"
Write-Host ""
