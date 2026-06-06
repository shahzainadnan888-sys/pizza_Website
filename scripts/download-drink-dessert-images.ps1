$headers = @{ "User-Agent" = "Mozilla/5.0" }
$base = Join-Path $PSScriptRoot "..\public\images"
New-Item -ItemType Directory -Force -Path "$base\drinks" | Out-Null
New-Item -ItemType Directory -Force -Path "$base\desserts" | Out-Null

$images = @{
  "drinks\soda.jpg" = "https://images.unsplash.com/photo-1775670360513-6a29d380a28f?w=800&q=85&fm=jpg"
  "drinks\juice.jpg" = "https://images.unsplash.com/photo-1619640911626-4a108282e45a?w=800&q=85&fm=jpg"
  "drinks\shake.jpg" = "https://images.unsplash.com/photo-1761637592257-3c5911ae5a3a?w=800&q=85&fm=jpg"
  "drinks\mocktail.jpg" = "https://images.unsplash.com/photo-1551024709-8f23befc6f87?w=800&q=85&fm=jpg"
  "desserts\cheesecake.jpg" = "https://images.unsplash.com/photo-1745427908327-bb4b100d6809?w=800&q=85&fm=jpg"
  "desserts\brownie.jpg" = "https://images.unsplash.com/photo-1766413580427-88906bbd722d?w=800&q=85&fm=jpg"
  "desserts\cookie.jpg" = "https://images.unsplash.com/photo-1776343801549-c1e012f9ba79?w=800&q=85&fm=jpg"
  "desserts\icecream.jpg" = "https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=800&q=85&fm=jpg"
  "desserts\lava.jpg" = "https://images.unsplash.com/photo-1762631176801-76ceba0814ab?w=800&q=85&fm=jpg"
}

foreach ($entry in $images.GetEnumerator()) {
  $out = Join-Path $base $entry.Key
  Write-Host "Downloading $($entry.Key)..."
  Invoke-WebRequest -Uri $entry.Value -OutFile $out -Headers $headers -UseBasicParsing
}

Write-Host "Done."
