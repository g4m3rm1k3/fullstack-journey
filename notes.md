# Notes - Tutorial 2: How to Learn Like an Engineer

## TDD Learning Loop

1. **Write a goal** - what should happen
2. **Predict** - what will the code do?
3. **Test** - verify you assumption
4. **Reflect** - why did it pass/fail?
5. **Refactor** - Simplify without changing behavior
6. **Repeat**

## Markdown

- **Bold** and *italic* help organize thinking
- Inline `code` improves recall

```js
console.log("This renders in color")
```

## Goal

I want to verify that my folder structure exists as expected

## Powershell vs Bash (Setup Script Notes)
|Concept | Bash | Powershell | Meaning |
|---------|-----|----------------|--------|
| Print Text | `echo` | `Write-Host` | Output to console |
| Check if folder exists | `[ -d folder ] ` | `Test-Path "folder"` | Returns True/False |
| Conditional | `&&` | `if{} else {}`| Then / else |
| Script file | `.sh` | `.ps1` | File extension difference |
| Run Script | `./scripts/setup.sh` | `.\scripts\setup.ps1` | Command to execute |
