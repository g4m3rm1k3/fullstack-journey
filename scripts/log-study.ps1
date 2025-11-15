$Date = Get-Date -Format "yyyy-MM-dd HH:mm"
$Entry = "| Date | $Args | ✅|"
Add-Content -Path ".\docs\study-log.md" -Value $Entry
Write-Host "Logged $Args"