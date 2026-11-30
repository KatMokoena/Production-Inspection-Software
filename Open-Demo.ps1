# Opens the line demo in the default browser.
# The demo starts a 10-pack run (8 good, 2 fail) and also has air bypass and Clear PLC queue.
$demo = Join-Path $PSScriptRoot "demo\index.html"
Start-Process $demo
