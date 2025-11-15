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

Write-Host "Checking docs folder..."
if (Test-Path "docs") {Write-Host "docs exist"} else {Write-Host "docs missing"}
if (Test-Path "docs/resources.md") {Write-Host "resources.md exists"} else {Write-Host "resources.md missing"}
if (Test-Path "src/exercises/001_hello_world.html"){
    Write-Host "Exercise 001 exists"
}else{
    Write-Host "Exercise 001 missing"
}