$base = Join-Path $PSScriptRoot "..\public\images"
$dirs = @("pizzas", "pastas", "drinks", "desserts", "categories", "hero", "deals")
foreach ($d in $dirs) {
  New-Item -ItemType Directory -Force -Path (Join-Path $base $d) | Out-Null
}

$images = @{
  "pizzas\margherita.jpg" = "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=800&q=85"
  "pizzas\cheese.jpg" = "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=800&q=85"
  "pizzas\pepperoni.jpg" = "https://images.unsplash.com/photo-1628840042765-356cda07504e?w=800&q=85"
  "pizzas\veggie.jpg" = "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=800&q=85"
  "pizzas\bbq.jpg" = "https://images.unsplash.com/photo-1593560708910-61dd98c46a4e?w=800&q=85"
  "pizzas\hawaiian.jpg" = "https://images.unsplash.com/photo-1604382354936-07c5d9983fd3?w=800&q=85"
  "pizzas\white.jpg" = "https://images.unsplash.com/photo-1565299507447-b8ad763227cc?w=800&q=85"
  "pizzas\meat.jpg" = "https://images.unsplash.com/photo-1595854342265-75495f3b413d?w=800&q=85"
  "pizzas\spicy.jpg" = "https://images.unsplash.com/photo-1613564834361-60669466871e?w=800&q=85"
  "pastas\alfredo.jpg" = "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=800&q=85"
  "pastas\red.jpg" = "https://images.unsplash.com/photo-1551183053-bf91a1d92241?w=800&q=85"
  "pastas\white.jpg" = "https://images.unsplash.com/photo-1473093290789-205b85481061?w=800&q=85"
  "pastas\mac.jpg" = "https://images.unsplash.com/photo-1543339494-1-9c1f882a2e9d?w=800&q=85"
  "pastas\baked.jpg" = "https://images.unsplash.com/photo-1563379926898-05f457115a38?w=800&q=85"
  "drinks\soda.jpg" = "https://images.unsplash.com/photo-1629203851122-3726cd394032?w=800&q=85"
  "drinks\juice.jpg" = "https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=800&q=85"
  "drinks\shake.jpg" = "https://images.unsplash.com/photo-1572495616817-fd79985e7c7d?w=800&q=85"
  "drinks\mocktail.jpg" = "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1f?w=800&q=85"
  "desserts\cheesecake.jpg" = "https://images.unsplash.com/photo-1533134486753-d8baff1b3c22?w=800&q=85"
  "desserts\brownie.jpg" = "https://images.unsplash.com/photo-1607924485667-eb5ed9a946b2?w=800&q=85"
  "desserts\cookie.jpg" = "https://images.unsplash.com/photo-1499638618980-f085baa0e97d?w=800&q=85"
  "desserts\icecream.jpg" = "https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=800&q=85"
  "desserts\lava.jpg" = "https://images.unsplash.com/photo-1624353365286-3f8d62daad51?w=800&q=85"
  "categories\pizzas.jpg" = "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=800&q=85"
  "categories\pastas.jpg" = "https://images.unsplash.com/photo-1551183053-bf91a1d92241?w=800&q=85"
  "categories\drinks.jpg" = "https://images.unsplash.com/photo-1572495616817-fd79985e7c7d?w=800&q=85"
  "hero\hero-pizza.jpg" = "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=1000&q=90"
  "deals\family.jpg" = "https://images.unsplash.com/photo-1595854342265-75495f3b413d?w=800&q=85"
  "deals\cheese.jpg" = "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=800&q=85"
  "deals\lunch.jpg" = "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=800&q=85"
}

foreach ($entry in $images.GetEnumerator()) {
  $out = Join-Path $base $entry.Key
  Write-Host "Downloading $($entry.Key)..."
  try {
    Invoke-WebRequest -Uri $entry.Value -OutFile $out -UseBasicParsing -TimeoutSec 60
  } catch {
    Write-Warning "Failed: $($entry.Key) - $($_.Exception.Message)"
  }
}

Write-Host "Done."
