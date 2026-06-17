# One-time setup: allow GitHub Pages to use your Clerk *development* instance.
# Get your Secret Key from Clerk Dashboard -> API keys (starts with sk_test_).
#
# Usage:
#   .\scripts\configure-clerk-github-pages.ps1
#   .\scripts\configure-clerk-github-pages.ps1 -SecretKey sk_test_...

param(
    [string]$SecretKey,
    [string]$Origin = "https://diegojimenez77.github.io"
)

if (-not $SecretKey) {
    $SecretKey = Read-Host "Clerk Secret Key (sk_test_...)"
}

if (-not $SecretKey.StartsWith("sk_test_") -and -not $SecretKey.StartsWith("sk_live_")) {
    Write-Error "Expected a Clerk secret key starting with sk_test_ or sk_live_."
    exit 1
}

$body = @{
    development_origin = $Origin
    allowed_origins = @($Origin)
    url_based_session_syncing = $true
} | ConvertTo-Json

try {
    Invoke-RestMethod `
        -Method PATCH `
        -Uri "https://api.clerk.com/v1/instance" `
        -Headers @{
            Authorization = "Bearer $SecretKey"
            "Content-Type" = "application/json"
        } `
        -Body $body | Out-Null
    Write-Host "Clerk instance updated for $Origin"
    Write-Host "Try login again at https://diegojimenez77.github.io/GatorType/login.html"
} catch {
    Write-Error "Clerk API request failed: $($_.Exception.Message)"
    exit 1
}
