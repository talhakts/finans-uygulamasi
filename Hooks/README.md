# Hooks Dizini — README

Bu dizin, projenin Git hook scriptlerini ve proje kurallarını içerir.

---

## 📂 Dosyalar

| Dosya | Tür | Açıklama |
|-------|-----|----------|
| `RULES.md` | Kurallar | Proje kuralları ve standartları (kod, commit, güvenlik) |
| `pre-commit` | Git Hook | Commit öncesi otomatik çalışır — kod kalite kontrolü |
| `commit-msg` | Git Hook | Commit mesajı formatını doğrular |
| `pre-push` | Git Hook | Push öncesi build + lint + güvenlik kontrolü |
| `check-project.sh` | Script | Manuel proje sağlık kontrolü |
| `setup-hooks.ps1` | Script | Hook'ları kurar (Windows) |
| `setup-hooks.sh` | Script | Hook'ları kurar (macOS/Linux) |

---

## 🚀 Kurulum (İlk Kez)

### Windows (PowerShell)
```powershell
.\Hooks\setup-hooks.ps1
```

### macOS / Linux
```bash
bash Hooks/setup-hooks.sh
```

---

## 🔍 Manuel Proje Kontrolü

```bash
# Tam kontrol (build dahil, ~30s)
bash Hooks/check-project.sh

# Hızlı kontrol (build atlanır, ~5s)
bash Hooks/check-project.sh --quick
```

---

## ⚡ Hook'ların Çalışma Sırası

```
git commit → [pre-commit] → [commit-msg] → Commit tamamlanır
git push   → [pre-push]   → Push tamamlanır
```

### pre-commit — Kontroller:
1. Yasaklı dosya taraması (`node_modules`, `dist`, `.env`)
2. `console.log` / `debugger` uyarısı
3. Büyük dosya tespiti (>500 KB)
4. `package.json` / `package-lock.json` tutarlılığı
5. Dosya isimlendirme kuralları (PascalCase)
6. Class component kullanım engeli

### commit-msg — Kontroller:
- Conventional Commits formatı: `<type>(<scope>): <açıklama>`
- Geçerli type'lar: `feat`, `fix`, `style`, `refactor`, `docs`, `chore`, `test`
- Başlık uzunluğu uyarısı (>72 karakter)

### pre-push — Kontroller:
1. Node.js versiyon uyumluluğu (min v18)
2. `node_modules` varlık kontrolü
3. Gizli veri / API anahtarı taraması
4. Lint kontrolü (`npm run lint`)
5. Production build testi (`npm run build`)
6. `.gitignore` tutarlılık kontrolü

---

## 🛑 Hook'u Geçici Atlamak

> ⚠️ **Sadece acil durumlarda kullanın!**

```bash
git commit --no-verify -m "chore: acil düzeltme"
git push --no-verify
```

---

Detaylı kurallar için **[RULES.md](./RULES.md)** dosyasını inceleyin.
