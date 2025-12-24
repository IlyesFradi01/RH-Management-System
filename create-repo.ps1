# Script to create GitHub repository using GitHub API
# You need a GitHub Personal Access Token with 'repo' scope

param(
    [Parameter(Mandatory=$true)]
    [string]$Token,
    
    [string]$RepoName = "RH-Management-System",
    [string]$Username = "IlyesFradi01",
    [string]$Description = "RH Management System - Complete Employee Management System with Web and Mobile Applications",
    [string]$Visibility = "public"  # or "private"
)

$headers = @{
    "Authorization" = "token $Token"
    "Accept" = "application/vnd.github.v3+json"
}

$body = @{
    name = $RepoName
    description = $Description
    private = ($Visibility -eq "private")
} | ConvertTo-Json

try {
    $response = Invoke-RestMethod -Uri "https://api.github.com/user/repos" -Method Post -Headers $headers -Body $body -ContentType "application/json"
    
    Write-Host "✅ Repository created successfully!" -ForegroundColor Green
    Write-Host "Repository URL: $($response.html_url)" -ForegroundColor Cyan
    Write-Host "`nNow you can push your code:" -ForegroundColor Yellow
    Write-Host "git push -u origin main" -ForegroundColor White
} catch {
    Write-Host "❌ Error creating repository:" -ForegroundColor Red
    Write-Host $_.Exception.Message -ForegroundColor Red
    Write-Host "`nMake sure:" -ForegroundColor Yellow
    Write-Host "1. Your token has 'repo' scope" -ForegroundColor White
    Write-Host "2. The repository name doesn't already exist" -ForegroundColor White
    Write-Host "3. You have proper GitHub permissions" -ForegroundColor White
}

