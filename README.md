# Production Inspection

A packaging-line inspection system: a desktop dashboard for the operator, and a line simulator that pairs front and back label results. A failed pack is rejected only when that pack reaches the reject station.

![Dashboard counting 10 packs, finishing at 8 passed and 2 failed](software-demo.gif)

## Stack

**Frontend**
- React 18 and TypeScript, built with Vite
- Chart.js for yield, defects, and shift trends
- Dashboard hosted in a WebView2 window

**Backend**
- C# / .NET 10 WPF desktop host
- SQL Server for SKUs, inspections, and shift history
- Embedded FTP server for live camera JPEGs
- Serilog logging and QuestPDF production reports

**Languages**
- C#
- TypeScript
- Structured Text (IEC 61131-3)
- SQL

**Frameworks**
- .NET and WPF
- React
- Microsoft Edge WebView2
- CODESYS

**PLC**
- Festo CECC-D, programmed in CODESYS
- Modbus TCP server; the inspection PC is the client
- Inputs: product sensor, E-stop, line reset, manual reject, reject-station sensor
- Outputs: infeed run, reject solenoid, red / amber / green stack light, line-run enable

**Cognex**
- Two In-Sight cameras, front and back (IS2800 / IS3800 generation)
- Native Mode for job load and Online
- Modbus holding registers for the inspection result and count
- FTP upload of each live JPEG into the dashboard
- Jobs edited in In-Sight Vision Suite

**Software**
- Windows inspection application (this dashboard)
- SQL Server
- The browser line simulator in this repo

**Other line hardware**
- External camera trigger sensor, shared by both cameras
- Reject diverter
- Conveyor and infeed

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
