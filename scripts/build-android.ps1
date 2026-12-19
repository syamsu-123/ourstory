# Build APK Android untuk OUR STORY.
# Otomatis memakai toolchain lokal yang sudah terpasang, atau JAVA_HOME/ANDROID_HOME
# yang ada di sistem (misal dari Android Studio).

$ErrorActionPreference = "Stop"

$projectRoot = Split-Path -Parent $PSScriptRoot
$toolchain = "C:\Users\LENOVO\AndroidToolchain"

function Resolve-JavaHome {
    if ($env:JAVA_HOME -and (Test-Path (Join-Path $env:JAVA_HOME "bin\java.exe"))) {
        return $env:JAVA_HOME
    }
    $jdkRoot = Join-Path $toolchain "jdk"
    if (Test-Path $jdkRoot) {
        $candidate = Get-ChildItem $jdkRoot -Directory | Sort-Object Name -Descending | Select-Object -First 1
        if ($candidate) { return $candidate.FullName }
    }
    throw "JDK tidak ditemukan. Install Android Studio atau set JAVA_HOME."
}

function Resolve-AndroidHome {
    if ($env:ANDROID_HOME -and (Test-Path $env:ANDROID_HOME)) { return $env:ANDROID_HOME }
    if ($env:ANDROID_SDK_ROOT -and (Test-Path $env:ANDROID_SDK_ROOT)) { return $env:ANDROID_SDK_ROOT }
    $localSdk = Join-Path $toolchain "sdk"
    if (Test-Path $localSdk) { return $localSdk }
    $defaultSdk = Join-Path $env:LOCALAPPDATA "Android\Sdk"
    if (Test-Path $defaultSdk) { return $defaultSdk }
    throw "Android SDK tidak ditemukan. Install Android Studio atau set ANDROID_HOME."
}

$env:JAVA_HOME = Resolve-JavaHome
$env:ANDROID_HOME = Resolve-AndroidHome
$env:ANDROID_SDK_ROOT = $env:ANDROID_HOME
$env:PATH = "$env:JAVA_HOME\bin;$env:ANDROID_HOME\platform-tools;$env:PATH"

$sdkDir = $env:ANDROID_HOME -replace '\\', '\\'
Set-Content -Path (Join-Path $projectRoot "android\local.properties") -Value "sdk.dir=$sdkDir" -Encoding ASCII

Write-Host "JAVA_HOME    = $env:JAVA_HOME"
Write-Host "ANDROID_HOME = $env:ANDROID_HOME"

Push-Location (Join-Path $projectRoot "android")
try {
    & ".\gradlew.bat" assembleDebug
    if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }
} finally {
    Pop-Location
}

$apk = Join-Path $projectRoot "android\app\build\outputs\apk\debug\app-debug.apk"
if (-not (Test-Path $apk)) { throw "APK tidak ditemukan di $apk" }

$outputDir = Join-Path $projectRoot "apk"
New-Item -ItemType Directory -Force -Path $outputDir | Out-Null
Copy-Item $apk (Join-Path $outputDir "OUR-STORY-debug.apk") -Force

Write-Host ""
Write-Host "Build selesai."
Write-Host "APK: $apk"
Write-Host "Salinan: $(Join-Path $outputDir 'OUR-STORY-debug.apk')"
