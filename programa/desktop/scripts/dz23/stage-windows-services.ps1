param(
    [Parameter(Mandatory = $true)][string]$Prepared,
    [Parameter(Mandatory = $true)][string]$Auth,
    [Parameter(Mandatory = $true)][string]$Destination
)

$ErrorActionPreference = 'Stop'
if ([System.Environment]::OSVersion.Platform -ne [System.PlatformID]::Win32NT) { throw 'A preparação de serviços Windows exige Windows.' }
function Resolve-Safe([string]$Value) {
    $absolute = [IO.Path]::GetFullPath($Value)
    if ($absolute -notmatch '^[A-Za-z]:[\\/]') { throw "Caminho absoluto obrigatório: $Value" }
    $cursor = $absolute
    while ($cursor) {
        if (Test-Path -LiteralPath $cursor) {
            $item = Get-Item -LiteralPath $cursor -Force
            if (($item.Attributes -band [IO.FileAttributes]::ReparsePoint) -ne 0) { throw "Link/junction não permitido: $cursor" }
        }
        $parent = Split-Path -Parent $cursor
        if ($parent -eq $cursor) { break }
        $cursor = $parent
    }
    return $absolute
}
function Require-File([string]$Path, [string]$Description) {
    if (-not (Test-Path -LiteralPath $Path -PathType Leaf)) { throw "$Description ausente: $Path" }
}

$preparedPath = Resolve-Safe $Prepared
$authPath = Resolve-Safe $Auth
$destinationPath = Resolve-Safe $Destination
if (Test-Path -LiteralPath $destinationPath) { throw 'O destino de serviços deve ser novo; não sobrescrevo uma pilha existente.' }
$bin = Join-Path $destinationPath 'bin'
$pg = Join-Path $bin 'pg'
Require-File (Join-Path $preparedPath 'bin/pg/bin/postgres.exe') 'PostgreSQL preparado'
Require-File (Join-Path $preparedPath 'bin/postgrest.exe') 'PostgREST preparado'
Require-File (Join-Path $authPath 'gotrue.exe') 'GoTrue compilado'
if (-not (Test-Path -LiteralPath (Join-Path $authPath 'gotrue-migrations') -PathType Container)) { throw 'Migrações GoTrue ausentes.' }
if (-not (Test-Path -LiteralPath (Join-Path $preparedPath 'manifest.json') -PathType Leaf)) { throw 'Manifesto do preparo Windows ausente.' }
if (-not (Test-Path -LiteralPath (Join-Path $authPath 'gotrue-build.json') -PathType Leaf)) { throw 'Manifesto da compilação GoTrue ausente.' }

New-Item -ItemType Directory -Path $pg -Force | Out-Null
Copy-Item -Path (Join-Path $preparedPath 'bin/pg/*') -Destination $pg -Recurse -Force
Copy-Item -LiteralPath (Join-Path $preparedPath 'bin/postgrest.exe') -Destination (Join-Path $bin 'postgrest.exe')
Copy-Item -LiteralPath (Join-Path $authPath 'gotrue.exe') -Destination (Join-Path $bin 'gotrue.exe')
Copy-Item -LiteralPath (Join-Path $authPath 'gotrue-migrations') -Destination (Join-Path $bin 'gotrue-migrations') -Recurse
Copy-Item -LiteralPath (Join-Path $preparedPath 'manifest.json') -Destination (Join-Path $bin 'windows-services-manifest.json')
Copy-Item -LiteralPath (Join-Path $authPath 'gotrue-build.json') -Destination (Join-Path $bin 'gotrue-build.json')
Write-Output "Serviços Windows preparados em $bin"
