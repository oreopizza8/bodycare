# ============================================================
# run-tests.ps1
# 한글 경로(...\작업중\...)에서 Gradle 9 테스트 워커가
# 클래스를 못 찾는(ClassNotFoundException) 환경 버그를 우회한다.
# backend 를 ASCII 전용 임시 경로로 복사한 뒤 테스트를 실행한다.
#
# 사용법:  powershell -ExecutionPolicy Bypass -File .\run-tests.ps1
# ============================================================
$ErrorActionPreference = 'Stop'
$src = $PSScriptRoot
$tmp = Join-Path $env:TEMP 'bodycare-backend-test'

Write-Host "[1/3] ASCII 임시 경로로 복사 -> $tmp"
if (Test-Path $tmp) { Remove-Item $tmp -Recurse -Force }
Copy-Item $src $tmp -Recurse
foreach ($d in @('build', '.gradle')) {
    $p = Join-Path $tmp $d
    if (Test-Path $p) { Remove-Item $p -Recurse -Force }
}

Write-Host "[2/3] gradlew clean test 실행..."
Push-Location $tmp
try {
    & "$tmp\gradlew.bat" clean test --no-daemon
    $code = $LASTEXITCODE
}
finally {
    Pop-Location
}

Write-Host ""
if ($code -eq 0) {
    Write-Host "[3/3] BUILD SUCCESSFUL - 전체 테스트 통과" -ForegroundColor Green
} else {
    Write-Host "[3/3] BUILD FAILED (exit=$code)" -ForegroundColor Red
}
Write-Host "테스트 리포트: $tmp\build\reports\tests\test\index.html"
exit $code
