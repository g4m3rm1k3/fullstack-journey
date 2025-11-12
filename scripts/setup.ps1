Write-Host "Running structure check..."

if (Test-Path "src"){
    Write-Host "src exists"
}else{
    Write-Host "src missing"
}

if (Test-Path "tests"){
    Write-Host "tests exists"
}else{
    Write-Host "tests missing"
}