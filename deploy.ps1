$ErrorActionPreference = "Stop"
$base = Split-Path -Parent $MyInvocation.MyCommand.Path
$root = Split-Path -Parent $base
$log = Join-Path $base "deploy-result.txt"

function Log($msg) {
  $line = "$(Get-Date -Format o) $msg"
  Add-Content -Path $log -Value $line
  Write-Host $line
}

try {
  Remove-Item $log -ErrorAction SilentlyContinue
  Log "Starting deploy from $base"

  function Copy-Project($srcName, $destName) {
    $src = Join-Path $root $srcName
    $dest = Join-Path $base $destName
    if (-not (Test-Path $src)) { throw "Missing source: $src" }
    if (Test-Path $dest) { Remove-Item $dest -Recurse -Force }
    New-Item -ItemType Directory -Path $dest -Force | Out-Null
    robocopy $src $dest /E /XD node_modules dist .vite /NFL /NDL /NJH /NJS | Out-Null
    if ($LASTEXITCODE -ge 8) { throw "robocopy failed for $srcName (exit $LASTEXITCODE)" }
    Log "Copied $srcName -> $destName"
  }

  Copy-Project "vedika-portfolio" "multiverse"
  Copy-Project "vedika-netflix-portfolio" "netflix"

  Set-Location $base
  if (-not (Test-Path ".git")) {
    git init | Out-Null
    Log "git init"
  }

  $remote = git remote get-url origin 2>$null
  if (-not $remote) {
    git remote add origin https://github.com/xovedika/portfolio.git
    Log "Added remote origin"
  }

  git add -A
  git status --short | Out-File -Append $log
  git commit -m "Add multiverse and Netflix-style portfolio sites" 2>&1 | ForEach-Object { Log $_ }

  $branch = git branch --show-current 2>$null
  if (-not $branch) {
    git checkout -b main | Out-Null
    $branch = "main"
  }
  Log "Pushing branch: $branch"

  git push -u origin $branch 2>&1 | ForEach-Object { Log $_ }
  if ($LASTEXITCODE -ne 0) {
    git push -u origin HEAD:main 2>&1 | ForEach-Object { Log $_ }
    $branch = "main"
  }

  Log "SUCCESS branch=$branch url=https://github.com/xovedika/portfolio"
  exit 0
}
catch {
  Log "ERROR: $_"
  exit 1
}
