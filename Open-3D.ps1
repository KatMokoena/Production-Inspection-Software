# Opens the 3D line simulator in the default browser.
# Needs the internet once so the page can load three.js.
$demo = Join-Path $PSScriptRoot "simulator\blendcor-3d-line-simulator.html"
Start-Process $demo
