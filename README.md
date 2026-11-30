# Production Inspection

A packaging-line inspection system for front and back labels. Two Cognex cameras inspect each pack. The PLC pairs those results to the pack on the belt and fires the reject pusher only when that pack reaches the pusher. A Windows dashboard shows the running product, live pictures, yield, and shift history.

![Line demo counting 10 packs, finishing at 8 passed and 2 rejected](software-demo.gif)

## Stack

<table>
<tr>
<td valign="top" width="50%">

<strong>Frontend</strong>
<ul>
<li>React 18 and TypeScript, built with Vite</li>
<li>Chart.js for yield, defects, and shift trends</li>
<li>Dashboard hosted in a WebView2 window</li>
<li>Operator view and a supervisor / admin view</li>
</ul>

<strong>Languages</strong>
<ul>
<li>C#</li>
<li>TypeScript</li>
<li>Structured Text (IEC 61131-3)</li>
<li>SQL</li>
</ul>

<strong>PLC</strong>
<ul>
<li>Festo CECC-D, programmed in CODESYS</li>
<li>Modbus TCP server; the inspection PC is the client</li>
<li>Tracks each pack from the product sensor to the reject sensor</li>
<li>Pairs front and back results inside a belt-time window</li>
<li>Fires the pusher after an output delay, so the pad meets the pack</li>
<li>Inputs: product sensor, E-stop, air pressure, line reset, manual reject, reject sensor</li>
<li>Outputs: infeed run, reject solenoid, red / amber / green stack light, line-run enable</li>
</ul>

</td>
<td valign="top" width="50%">

<strong>Backend</strong>
<ul>
<li>C# / .NET 10 WPF desktop host</li>
<li>SQL Server for SKUs, inspections, users, and shift history</li>
<li>Embedded FTP server for live camera JPEGs</li>
<li>Serilog logging and QuestPDF production reports</li>
<li>Daily close-out at 06:00: plant, SKU, and shift PDFs, then the dashboard starts the new production day</li>
</ul>

<strong>Frameworks</strong>
<ul>
<li>.NET and WPF</li>
<li>React</li>
<li>Microsoft Edge WebView2</li>
<li>CODESYS</li>
</ul>

<strong>Cognex</strong>
<ul>
<li>Two In-Sight cameras, front and back (IS2800 / IS3800 generation)</li>
<li>Native Mode for job load, Online, and boot-into-Online</li>
<li>Modbus holding registers for the inspection result and count</li>
<li>FTP upload of each live JPEG into the dashboard</li>
<li>Jobs edited in In-Sight Vision Suite</li>
</ul>

<strong>Other line hardware</strong>
<ul>
<li>One product sensor that starts the pack and fires both cameras</li>
<li>Reject sensor, then a pneumatic pusher downstream of it</li>
<li>Compressed air for the pusher, with an admin air bypass</li>
<li>Conveyor and infeed</li>
</ul>

</td>
</tr>
</table>

## What the line does

The PLC makes the reject decision. The inspection PC loads the camera jobs, shows the pictures, writes the timing, and keeps the history.

| On the line | What happens |
| --- | --- |
| Pairing | A pack stays unjudged until both cameras report. Pass, fail, and cross-pack are camera codes 1, 0, and 2. A missing result is a fail. |
| Reject | A fail is queued. The pusher fires only after that pack passes the reject sensor and the belt has run the output delay. Good packs ahead of it stay on the belt. |
| Cross-pack | Stops the line when the pusher fires, so that pack is already off the belt. **Line reset** releases the stop. |
| Line timing | Camera window, reject window, output delay, push time, and the double-pulse filter are set in the app and sent to the PLC. |
| Calibrate | An admin runs spaced bottles. The PLC records when each camera result arrived and when the bottle reached the reject sensor. The app proposes every timing value. **Use these values**, then **Save and send to PLC**. |
| Air lost | Infeed and conveyor stop. An admin can turn on **Air bypass** so the line can be cleared. The pusher cannot move, so failed packs are taken off by hand. The bypass ends when air has been back for 2 seconds. |
| Clear PLC queue | An admin empties the belt list, the camera pairing, and the waiting rejects, then the camera counters are re-read. A pack still between the product sensor and the reject station is pushed off. |
| Infeed | An admin starts and stops the infeed from the dashboard. E-stop and a cross-pack stop still win. |
| Camera jobs | Choosing a SKU loads the front and back jobs, checks the names, and puts both cameras Online. A watchdog repeats Online every 20 seconds. After a good load, the camera is set to boot into that job already Online. |
| Live pictures | Each camera uploads a JPEG over FTP. The panel updates as the frame arrives. Rotation is per camera. Archive can be off, fails only, or every frame. |
| Reports | **Export PDF report** for the plant, a SKU, or a shift. At 06:00 the previous production day (morning 06:00–14:00, afternoon 14:00–22:00, night 22:00–06:00) is written to PDF and the live counters roll to the new day. |
| Archive dashboard | Counts the running SKU from zero on screen. Trends, PDFs, and the 06:00 report still include every pack. |

Connections on the dashboard: front camera, back camera, PLC, air pressure, PLC alarms, and, for supervisors, the database. After bottles have been timed, an admin also sees a line-timing light.

## Who sees what

| | Operator | Supervisor | Admin |
| --- | --- | --- | --- |
| Dashboard, live pictures, pass rate, rejects | Yes | Yes | Yes |
| Comparison, SKU Config, Settings | | Yes | Yes |
| Export PDF, edit SKUs and checks | | Yes | Yes |
| Start / stop infeed, archive dashboard | | | Yes |
| Air bypass, Clear PLC queue | | | Yes |
| Calibrate, user accounts | | | Yes |

Changing the running SKU asks for a sign-in if nobody is signed in. The belt should be empty first: packs already on it are checked against the new job.

## Run the line demo

No install. Double-click `Open-Demo.ps1`, or open `demo/index.html` in Chrome or Edge.

The line starts on its own and feeds **10 packs** (8 good, 2 fail). **Replay 10 packs** runs that count again. **Start line** keeps the belt moving so you can inject Good, Fail, or Cross.

**Lose air** holds the belt. **Air bypass** (only while air is lost) lets it run, and a failed pack is not pushed. **Clear PLC queue** forgets packs already on the belt; any of them still short of the reject sensor are pushed off. **Withhold Front** or **Withhold Back** is a camera that never answers: that pack times out and is rejected.

| Counter | Result |
| --- | --- |
| Packs fed | 10 |
| Seen by the product sensor | 10 |
| Passed | 8 |
| Failed | 2 |
| In the reject bin | 2 |

A pack stays grey until both cameras report. A fail is queued at the cameras and diverted at the pusher, downstream of the reject sensor. Good packs ahead of it stay on the belt.

![Six of ten packs on the line, three already passed](screenshots/01-counting.png)

![Line stopped after 10 packs, 2 in the reject bin](screenshots/02-ten-packs-counted.png)

## 3D line simulation

The same line, with the PLC behaviour in 3D: belt timing, camera windows, the output delay before the pusher, cross-pack stop, air loss and air bypass, and Clear PLC queue. Click a bottle to inspect it. Drag to rotate, right-drag to pan, wheel to zoom.

No install. Double-click `Open-3D.ps1`, or open `simulator/blendcor-3d-line-simulator.html` in Chrome or Edge. The page loads three.js from the internet once.

The left panel feeds bottles and runs scripted scenarios (normal production, a missed camera, a double pulse, air lost, Clear PLC queue, and others). `simulator/blendcor-3d-line-simulator-50cm.html` is the same line with the reject station 50 cm after the cameras.

To serve both layouts:

```powershell
node simulator/serve.js
```

Then open `http://localhost:8765/` for the installed line and `http://localhost:8765/50cm` for the 50 cm trial.

## Dashboard

The same 10-pack run, on the inspection dashboard. At 4 packs the yield is 75%. At 10 packs it is 80%: 8 passed, 2 failed.

The dashboard is the running product: SKU select, infeed, live front and back pictures, the checks for this job, defect breakdown, and the last 7 days. Supervisors and admins also open Comparison and SKU Config.

![Four packs counted: 3 passed, 1 failed](screenshots/software-counting.png)

![Ten packs counted: 8 passed, 2 failed](screenshots/software-ten-counted.png)

![Label comparison for the running product](screenshots/app/02-comparison.png)

![SKU configuration](screenshots/app/03-sku-config.png)
