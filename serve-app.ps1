param(
  [int]$Port = 8765,
  [switch]$NoBrowser
)

$ErrorActionPreference = 'Stop'
$root = [System.IO.Path]::GetFullPath($PSScriptRoot).TrimEnd('\') + '\'
$prefix = "http://127.0.0.1:$Port/"
$listener = New-Object System.Net.HttpListener
$listener.Prefixes.Add($prefix)

try {
  $listener.Start()
  Write-Host "Vietnamese Learning App: $prefix"
  Write-Host 'Keep this window open while using the app. Press Ctrl+C to stop.'
  if (-not $NoBrowser) {
    Start-Process $prefix
  }

  while ($listener.IsListening) {
    $context = $listener.GetContext()
    $relativePath = [Uri]::UnescapeDataString($context.Request.Url.AbsolutePath.TrimStart('/'))
    if ([string]::IsNullOrWhiteSpace($relativePath)) {
      $relativePath = 'index.html'
    }

    $filePath = [System.IO.Path]::GetFullPath((Join-Path $root $relativePath))
    if (-not $filePath.StartsWith($root, [System.StringComparison]::OrdinalIgnoreCase) -or
        -not (Test-Path -LiteralPath $filePath -PathType Leaf)) {
      $context.Response.StatusCode = 404
      $context.Response.Close()
      continue
    }

    $contentTypes = @{
      '.html' = 'text/html; charset=utf-8'
      '.js' = 'application/javascript; charset=utf-8'
      '.css' = 'text/css; charset=utf-8'
      '.md' = 'text/plain; charset=utf-8'
      '.data' = 'application/octet-stream'
    }
    $extension = [System.IO.Path]::GetExtension($filePath)
    if ($contentTypes.ContainsKey($extension)) {
      $context.Response.ContentType = $contentTypes[$extension]
    }

    $fileStream = [System.IO.File]::OpenRead($filePath)
    try {
      $context.Response.ContentLength64 = $fileStream.Length
      $fileStream.CopyTo($context.Response.OutputStream)
    } finally {
      $fileStream.Dispose()
      $context.Response.Close()
    }
  }
} finally {
  if ($listener.IsListening) {
    $listener.Stop()
  }
  $listener.Close()
}
