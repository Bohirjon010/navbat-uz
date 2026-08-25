$ErrorActionPreference = "Stop"

$projectRoot = Join-Path $PSScriptRoot ".."
$pocketRoot = Join-Path $projectRoot "pocket"

# PocketBase serves pb_public. Keep it synchronized with the Vercel frontend.
Copy-Item (Join-Path $pocketRoot "index.html") (Join-Path $pocketRoot "pb_public\\index.html") -Force
Copy-Item (Join-Path $pocketRoot "app.js") (Join-Path $pocketRoot "pb_public\\app.js") -Force
Copy-Item (Join-Path $pocketRoot "styles.css") (Join-Path $pocketRoot "pb_public\\styles.css") -Force
Copy-Item (Join-Path $pocketRoot "image.png") (Join-Path $pocketRoot "pb_public\\image.png") -Force
Copy-Item (Join-Path $pocketRoot "config.js") (Join-Path $pocketRoot "pb_public\\config.js") -Force

$healthUrl = "http://127.0.0.1:8090/api/health"
try {
  $health = Invoke-RestMethod -Uri $healthUrl -TimeoutSec 2 -ErrorAction Stop
  if ($health.code -eq 200) {
    Write-Host "PocketBase allaqachon http://127.0.0.1:8090 manzilida ishlayapti."
    exit 0
  }
} catch {
  # Port bo'sh bo'lsa PocketBase quyida ishga tushadi.
}

$listener = Get-NetTCPConnection -LocalPort 8090 -State Listen -ErrorAction SilentlyContinue |
  Select-Object -First 1
if ($listener) {
  $owner = Get-Process -Id $listener.OwningProcess -ErrorAction SilentlyContinue
  $ownerName = if ($owner) { $owner.ProcessName } else { "noma'lum jarayon" }
  throw "8090 portini $ownerName band qilgan. PocketBase'ni shu portga ishga tushirish uchun jarayonni to'xtating."
}

& (Join-Path $pocketRoot "pocketbase.exe") serve --http=127.0.0.1:8090
