# Production Inspection

A packaging-line inspection system: a desktop dashboard for the operator, and a line simulator that pairs front and back label results. A failed pack is rejected only when that pack reaches the reject station.

![Dashboard counting 10 packs, finishing at 8 passed and 2 failed](software-demo.gif)

## Stack

.NET WPF · WebView2 · industrial cameras · CODESYS PLC · Modbus

## Run the line

No install. Double-click `Open-Demo.ps1`, or open `demo/index.html` in Chrome or Edge.

The line starts on its own and feeds **10 packs** (8 good, 2 fail). **Replay 10 packs** runs that count again. **Start line** keeps the belt moving so you can inject Good, Fail, or Cross.

| Counter | Result |
| --- | --- |
| Packs fed | 10 |
| Seen by the product sensor | 10 |
| Passed | 8 |
| Failed | 2 |
| In the reject bin | 2 |

A pack stays grey until both cameras report. A fail is queued and diverted at the reject station. Good packs ahead of it stay on the belt.

![Six of ten packs on the line, three already passed](screenshots/01-counting.png)

![Line stopped after 10 packs, 2 in the reject bin](screenshots/02-ten-packs-counted.png)

## Dashboard

The same 10-pack run, on the operator dashboard. At 4 packs the yield is 75%. At 10 packs it is 80%: 8 passed, 2 failed.

![Four packs counted: 3 passed, 1 failed](screenshots/software-counting.png)

![Ten packs counted: 8 passed, 2 failed](screenshots/software-ten-counted.png)

![Label comparison for the running product](screenshots/app/02-comparison.png)

![SKU configuration](screenshots/app/03-sku-config.png)
