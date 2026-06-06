$headers = @{ "User-Agent" = "Mozilla/5.0" }
$base = Join-Path $PSScriptRoot "..\public\images"

$dirs = @("pizzas", "pastas", "drinks", "desserts", "hero", "categories", "deals")
foreach ($d in $dirs) {
  New-Item -ItemType Directory -Force -Path (Join-Path $base $d) | Out-Null
}

$images = @{
  "pizzas\margherita.jpg" = "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=800&q=80&fm=jpg"
  "pizzas\cheese.jpg" = "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=800&q=80&fm=jpg"
  "pizzas\pepperoni.jpg" = "https://images.unsplash.com/photo-1719115144585-d4cf6b606563?w=800&q=80&fm=jpg"
  "pizzas\veggie.jpg" = "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=800&q=80&fm=jpg"
  "pizzas\bbq.jpg" = "https://images.unsplash.com/photo-1719115144585-d4cf6b606563?w=800&q=80&fm=jpg"
  "pizzas\hawaiian.jpg" = "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=800&q=80&fm=jpg"
  "pizzas\white.jpg" = "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=800&q=80&fm=jpg"
  "pizzas\meat.jpg" = "https://images.unsplash.com/photo-1719115144585-d4cf6b606563?w=800&q=80&fm=jpg"
  "pizzas\spicy.jpg" = "https://images.unsplash.com/photo-1719115144585-d4cf6b606563?w=800&q=80&fm=jpg"
  "pastas\alfredo.jpg" = "https://images.unsplash.com/photo-1771350724065-d59ac76aeffc?w=800&q=80&fm=jpg"
  "pastas\red.jpg" = "https://images.unsplash.com/photo-1749169337822-d875fd6f4c9d?w=800&q=80&fm=jpg"
  "pastas\white.jpg" = "https://images.unsplash.com/photo-1727355819370-5646696bf71d?w=800&q=80&fm=jpg"
  "pastas\mac.jpg" = "https://images.unsplash.com/photo-1771350724065-d59ac76aeffc?w=800&q=80&fm=jpg"
  "pastas\baked.jpg" = "https://images.unsplash.com/photo-1749169337822-d875fd6f4c9d?w=800&q=80&fm=jpg"
  "drinks\soda.jpg" = "https://images.unsplash.com/photo-1775670360513-6a29d380a28f?w=800&q=80&fm=jpg"
  "drinks\juice.jpg" = "https://images.unsplash.com/photo-1619640911626-4a108282e45a?w=800&q=80&fm=jpg"
  "drinks\shake.jpg" = "https://images.unsplash.com/photo-1761637592257-3c5911ae5a3a?w=800&q=80&fm=jpg"
  "drinks\mocktail.jpg" = "https://images.unsplash.com/photo-1551024709-8f23befc6f87?w=800&q=80&fm=jpg"
  "desserts\cheesecake.jpg" = "https://images.unsplash.com/photo-1745427908327-bb4b100d6809?w=800&q=80&fm=jpg"
  "desserts\brownie.jpg" = "https://images.unsplash.com/photo-1766413580427-88906bbd722d?w=800&q=80&fm=jpg"
  "desserts\cookie.jpg" = "https://images.unsplash.com/photo-1776343801549-c1e012f9ba79?w=800&q=80&fm=jpg"
  "desserts\icecream.jpg" = "https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=800&q=80&fm=jpg"
  "desserts\lava.jpg" = "https://images.unsplash.com/photo-1762631176801-76ceba0814ab?w=800&q=80&fm=jpg"
  "hero\hero-pizza.jpg" = "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=1000&q=80&fm=jpg"
  "categories\pizzas.jpg" = "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=800&q=80&fm=jpg"
  "categories\pastas.jpg" = "https://images.unsplash.com/photo-1749169337822-d875fd6f4c9d?w=800&q=80&fm=jpg"
  "deals\family.jpg" = "https://images.unsplash.com/photo-1719115144585-d4cf6b606563?w=800&q=80&fm=jpg"
  "deals\cheese.jpg" = "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=800&q=80&fm=jpg"
  "deals\lunch.jpg" = "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=800&q=80&fm=jpg"
}

foreach ($entry in $images.GetEnumerator()) {
  $out = Join-Path $base $entry.Key
  Write-Host "Downloading $($entry.Key)..."
  Invoke-WebRequest -Uri $entry.Value -OutFile $out -Headers $headers -UseBasicParsing
}

Write-Host "Done."
