Write-Host "Running Dev Environment Check..."
foreach ($cmd in @("git", "node", "npm")) {
    if (Get-Command $cmd -ErrorACtion SilentlyContinue){
        $v = & $cmd --version
        Write-Host "$cmd found: $v"
    }else{
        Write-Host "$cmd missing"
    }
}