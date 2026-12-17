import type { SupportCategorySlug, SupportService } from "@/types";

export const supportCategories: Array<{ slug: SupportCategorySlug; label: string }> = [
  { slug: "setup-and-installation", label: "Setup and installation" },
  { slug: "wireless-connectivity", label: "Wireless connectivity" },
  { slug: "printing-errors", label: "Printing errors" },
  { slug: "driver-and-software", label: "Driver and software issues" },
  { slug: "scanning-issues", label: "Scanning issues" },
  { slug: "print-quality", label: "Print quality" },
  { slug: "paper-feed-issues", label: "Paper feed issues" },
];

export const services: SupportService[] = [
  {
    id: "svc-setup",
    slug: "printer-installation",
    title: "Printer Setup and Installation",
    category: "setup-and-installation",
    categoryLabel: "Setup and installation",
    shortDescription:
      "Guidance for connecting, configuring and preparing a printer for everyday use.",
    fullDescription:
      "Setting up a new or relocated printer involves physical preparation, clean power and cable checks, network or USB pairing, and verifying the correct system print queue. Our structured setup guidance helps reduce common first-print configuration mistakes across home and office environments.",
    supportScope: "USB, Wi-Fi & Ethernet initial setup",
    operatingSystems: ["Windows", "macOS", "Linux", "iOS & Android"],
    imageGallery: [
      {
        src: "/images/products/pf-c140-front.webp",
        alt: "Desktop printer prepared with paper feed for initial setup and installation",
        label: "Front Setup View",
      },
      {
        src: "/images/products/pf-c140-alt.webp",
        alt: "Printer rear paper support and output tray view",
        label: "Paper Path Angle",
      },
      {
        src: "/images/products/pf-c140-detail.webp",
        alt: "Close-up of printer status indicator and paper tray latch",
        label: "Hardware Detail",
      },
    ],
    commonSymptoms: [
      "Printer powers on but does not appear when adding a device in system settings",
      "Initial alignment or test page fails to complete after unboxing",
      "USB cable is connected before software prompts, causing generic driver binding",
      "Ink cartridges or starter bottles are installed with protective shipping seals still attached",
    ],
    possibleCauses: [
      "Remaining internal orange packing tape or protective film on cartridges or scanner locks",
      "Outdated OS print subsystem or blocked USB hub port",
      "Connecting to a guest or isolated Wi-Fi SSID rather than the primary local network",
    ],
    troubleshootingSteps: [
      "Verify all shipping tape, foam inserts, and cartridge protective tabs have been safely removed.",
      "Plug the printer directly into a wall outlet rather than an overloaded surge strip.",
      "Load plain A4 or Letter paper cleanly against the tray guides without overfilling.",
      "Connect via USB directly to the computer or run the wireless setup menu on the printer panel.",
      "Add the printer in Windows Settings or macOS System Settings and print a standard test page.",
    ],
    whenToRequestSupport:
      "If the printer reports an initialization error code, fails to recognize starter cartridges, or will not register on your computer after completing basic checks, submit a support request with your printer model and operating system.",
    officialDriverNote:
      "Always download verified setup utilities and model-specific drivers directly from your printer manufacturer's official support website.",
    relatedServices: ["wireless-printer-setup", "driver-installation", "scanner-configuration"],
    faqs: [
      {
        question: "Should I connect the USB cable before installing drivers?",
        answer:
          "Many printer installers ask you to wait until prompted before plugging in the USB cable. Check the manufacturer's quick-start guide for your exact model.",
      },
      {
        question: "Do I need a manufacturer account to complete basic printing?",
        answer:
          "Standard local printing over USB or Wi-Fi typically works through built-in OS print queues (such as IPP or AirPrint-compatible queues) without cloud subscriptions, depending on the model.",
      },
    ],
    seoTitle: "Printer Setup and Installation Guidance",
    seoDescription:
      "Step-by-step guidance for connecting, configuring, and preparing a printer for Windows, macOS, and wireless home or office networks.",
  },
  {
    id: "svc-wireless",
    slug: "wireless-printer-setup",
    title: "Wireless Printer Setup",
    category: "wireless-connectivity",
    categoryLabel: "Wireless connectivity",
    shortDescription:
      "Assistance with Wi-Fi connectivity, wireless configuration and network-related printer problems.",
    fullDescription:
      "Wireless printers rely on stable router placement, compatible frequency bands, and consistent local IP assignment. We outline clear steps to join your printer to Wi-Fi, resolve intermittent disconnects, and align mobile and desktop devices on the same network.",
    supportScope: "2.4 GHz / 5 GHz Wi-Fi & IP stability",
    operatingSystems: ["Windows", "macOS", "iOS", "Android", "Linux"],
    imageGallery: [
      {
        src: "/images/products/pf-m240-front.webp",
        alt: "Wireless multifunction desktop printer on neutral surface",
        label: "Wireless Studio View",
      },
      {
        src: "/images/products/pf-m240-alt.webp",
        alt: "Side view of wireless desktop printer enclosure",
        label: "Profile View",
      },
      {
        src: "/images/products/pf-m240-detail.webp",
        alt: "Front wireless status LED and paper output tray detail",
        label: "Status Detail",
      },
    ],
    commonSymptoms: [
      "Printer cannot locate the home or office Wi-Fi network name (SSID)",
      "Connection drops after the router restarts or the printer wakes from sleep",
      "Laptop prints over Wi-Fi while smartphones cannot discover the printer",
      "WPS button pairing times out repeatedly",
    ],
    possibleCauses: [
      "Printer supports only 2.4 GHz Wi-Fi while the router broadcasts a 5 GHz-only band",
      "Client or AP isolation enabled on guest Wi-Fi networks",
      "Dynamic IP address lease changed after a router reboot, breaking the saved printer port",
    ],
    troubleshootingSteps: [
      "Confirm the computer or mobile device and the printer are joining the exact same Wi-Fi network name (avoid guest networks).",
      "Check whether your printer model supports 2.4 GHz only or dual-band 2.4/5 GHz Wi-Fi.",
      "Move the printer within clear router range away from thick masonry or microwave interference.",
      "Print a wireless network configuration page from the printer's menu to verify its IP address and signal strength.",
      "Re-run the wireless setup wizard on the printer panel or temporarily configure Wi-Fi via USB setup.",
    ],
    whenToRequestSupport:
      "Submit a support request if your printer keeps dropping off the router after assigning a stable network profile or if corporate/mesh Wi-Fi rules prevent discovery.",
    officialDriverNote:
      "Refer to your printer manufacturer's official documentation for model-specific wireless reset and WPS button sequences.",
    relatedServices: ["printer-offline-issues", "printer-installation", "driver-installation"],
    faqs: [
      {
        question: "Why does my printer not see my 5 GHz Wi-Fi network?",
        answer:
          "Many compact printers only include a 2.4 GHz radio. If your router combines 2.4 GHz and 5 GHz under one name or disables 2.4 GHz, check router settings or enable a 2.4 GHz band.",
      },
      {
        question: "Can I use a VPN while printing wirelessly?",
        answer:
          "Some strict VPN clients route all traffic away from local LAN subnets, hiding local printers. Temporarily pausing the VPN or enabling local LAN access in VPN settings often restores discovery.",
      },
    ],
    seoTitle: "Wireless Printer Setup & Wi-Fi Connectivity Support",
    seoDescription:
      "Practical wireless printer configuration guidance for 2.4 GHz / 5 GHz routers, mesh Wi-Fi, and mobile printing discovery.",
  },
  {
    id: "svc-offline",
    slug: "printer-offline-issues",
    title: "Printer Offline Issues",
    category: "printing-errors",
    categoryLabel: "Printing errors",
    shortDescription:
      "Troubleshooting guidance for printers that appear offline or cannot communicate with connected devices.",
    fullDescription:
      "Seeing an 'Offline' status even when the printer is powered on is one of the most frequent desktop interruptions. It usually points to a communication mismatch between the operating system print spooler and the printer's active USB or network port.",
    supportScope: "Spooler, WSD port & IP checks",
    operatingSystems: ["Windows", "macOS", "Linux"],
    imageGallery: [
      {
        src: "/images/products/pf-l210-front.webp",
        alt: "Monochrome office laser printer displaying enclosed front cassette",
        label: "Office Laser View",
      },
      {
        src: "/images/products/pf-l210-alt.webp",
        alt: "Laser printer chassis ventilation and paper tray profile",
        label: "Side Profile",
      },
      {
        src: "/images/products/pf-l210-detail.webp",
        alt: "Printer power status indicator and enclosed tray detail",
        label: "Control Detail",
      },
    ],
    commonSymptoms: [
      "Printer is switched on with ready light, yet Windows or macOS displays 'Offline'",
      "Print jobs accumulate in the queue without waking the printer",
      "A duplicate copy of the printer appears in Devices and Printers",
      "Status alternates between Ready and Offline unpredictably",
    ],
    possibleCauses: [
      "'Use Printer Offline' manually or automatically toggled in the Windows print queue",
      "Printer IP address changed on the router while Windows points to a WSD or old IP port",
      "Corrupted print spooler queue blocking communication",
      "Loose USB cable or printer entered deep sleep without waking over the network",
    ],
    troubleshootingSteps: [
      "Check physical power and confirm no blinking error lights or open paper doors appear on the printer.",
      "On Windows, open the print queue, select the Printer menu, and ensure 'Use Printer Offline' and 'Pause Printing' are unchecked.",
      "Restart the printer and your computer to refresh USB and local network handshakes.",
      "Verify you are printing to the active printer entry rather than an older duplicate queue.",
      "If connected over Wi-Fi, confirm the printer's current IP address matches the port configured in Printer Properties.",
    ],
    whenToRequestSupport:
      "If offline errors return immediately after clearing the print queue and verifying network alignment, submit a support request with your OS version and connection type.",
    officialDriverNote:
      "Manufacturer-supplied Standard TCP/IP port configurations and official firmware updates can resolve recurring sleep-wake disconnects on specific models.",
    relatedServices: ["printing-problems", "wireless-printer-setup", "driver-installation"],
    faqs: [
      {
        question: "Why did my printer go offline right after a router restart?",
        answer:
          "The router likely assigned a new dynamic IP address to the printer. Re-adding the printer or checking its updated IP address restores communication.",
      },
    ],
    seoTitle: "Printer Offline Issues Troubleshooting",
    seoDescription:
      "Resolve printer offline status on Windows and macOS by checking print queues, network IP alignment, and USB connections.",
  },
  {
    id: "svc-drivers",
    slug: "driver-installation",
    title: "Driver Installation",
    category: "driver-and-software",
    categoryLabel: "Driver and software issues",
    shortDescription:
      "Help understanding printer driver requirements, operating system compatibility and installation problems.",
    fullDescription:
      "Correct printer drivers translate documents into instructions your specific hardware understands and unlock duplexing, tray selection, and scanning. We explain when built-in OS drivers suffice, when full manufacturer packages are needed, and how to perform a clean reinstall safely.",
    supportScope: "OS compatibility & clean driver setup",
    operatingSystems: ["Windows", "macOS", "Linux"],
    imageGallery: [
      {
        src: "/images/products/pf-c280-front.webp",
        alt: "Studio inkjet printer front three-quarter hardware view",
        label: "Studio Hardware View",
      },
      {
        src: "/images/products/pf-c280-alt.webp",
        alt: "Studio inkjet printer rear feed and chassis profile",
        label: "Rear Feed Angle",
      },
      {
        src: "/images/products/pf-c280-detail.webp",
        alt: "Close-up of control buttons and cassette alignment",
        label: "Control Strip Detail",
      },
    ],
    commonSymptoms: [
      "Driver installer hangs during device detection or exits with a setup error",
      "Duplex printing, color profiles, or scanner options are missing after an OS update",
      "Generic system driver prints garbled characters or blank pages",
      "Multiple stale printer instances remain in system settings",
    ],
    possibleCauses: [
      "Installing an older driver package incompatible with a newer Windows or macOS release",
      "Leftover partial driver files from a previously interrupted installation",
      "Security or firewall software temporarily blocking local printer discovery during setup",
    ],
    troubleshootingSteps: [
      "Confirm your exact operating system version and architecture (e.g., Windows 11, macOS Sequoia, Apple Silicon or x64).",
      "Visit the printer manufacturer's official support website to check compatible driver packages for your exact model.",
      "Remove broken or duplicate printer queues from system settings before retrying installation.",
      "Restart the computer to clear locked spooler handles, then run the verified manufacturer installer.",
      "Avoid third-party driver aggregator websites; use only official manufacturer or OS-native packages.",
    ],
    whenToRequestSupport:
      "Request technical support if you need help identifying the right driver path for your OS version or clearing stubborn legacy print queues.",
    officialDriverNote:
      "HP-Print does not host or distribute executable printer drivers. Always obtain software directly from your manufacturer's official support portal.",
    relatedServices: ["printer-installation", "scanner-configuration", "printing-problems"],
    faqs: [
      {
        question: "Do I need a driver on macOS if AirPrint-compatible printing is built in?",
        answer:
          "Many modern network printers work with built-in macOS AirPrint/IPP support for basic printing, though specialized paper profiles or advanced scanning may require the manufacturer's official software.",
      },
    ],
    seoTitle: "Printer Driver Installation & Compatibility Guidance",
    seoDescription:
      "Understand printer driver requirements, operating system compatibility, and safe reinstallation practices without unofficial downloads.",
  },
  {
    id: "svc-printing-problems",
    slug: "printing-problems",
    title: "Printing Problems",
    category: "printing-errors",
    categoryLabel: "Printing errors",
    shortDescription:
      "Guidance for stuck print jobs, print queue errors and printers that fail to respond.",
    fullDescription:
      "When documents sit indefinitely in the print queue or fail silently without an error message, the problem often lies in a stalled spooler service, an incompatible file format, or a paper-size mismatch waiting on the printer's tray confirmation.",
    supportScope: "Print queue & spooler recovery",
    operatingSystems: ["Windows", "macOS", "Linux"],
    imageGallery: [
      {
        src: "/images/products/pf-l450-front.webp",
        alt: "Workgroup monochrome laser printer front view",
        label: "Workgroup Laser View",
      },
      {
        src: "/images/products/pf-l450-alt.webp",
        alt: "Workgroup laser printer side profile",
        label: "Side Profile",
      },
      {
        src: "/images/products/pf-l450-detail.webp",
        alt: "Laser printer status panel and paper tray detail",
        label: "Tray Detail",
      },
    ],
    commonSymptoms: [
      "Print jobs remain stuck on 'Spooling' or 'Deleting' in the queue",
      "Printer feeds a blank sheet or stalls halfway through a PDF",
      "Printer screen displays a paper size mismatch prompt (e.g., Letter vs. A4)",
      "One application prints normally while another fails to send jobs",
    ],
    possibleCauses: [
      "Corrupted print job stuck at the top of the system print spooler",
      "Document page size differs from the paper size loaded in the active tray",
      "Wrong default printer selected (e.g., 'Save as PDF' or an older disconnected queue)",
    ],
    troubleshootingSteps: [
      "Verify the correct printer is selected in the application's Print dialog and check tray paper size settings.",
      "Cancel all pending documents in the print queue; if a job refuses to delete, power-cycle the printer and restart the print spooler.",
      "Test printing a simple plain-text document or browser page to rule out a corrupted PDF file.",
      "Confirm ink or toner levels are not depleted and no paper door is slightly ajar.",
    ],
    whenToRequestSupport:
      "Submit a support request if jobs consistently fail across multiple applications or if the printer displays a persistent hardware error code.",
    officialDriverNote:
      "Model-specific error light patterns and error codes are documented in your manufacturer's official user manual.",
    relatedServices: ["printer-offline-issues", "driver-installation", "print-quality-issues"],
    faqs: [
      {
        question: "Why won't a canceled print job disappear from the queue?",
        answer:
          "Windows or macOS may hold a locked spool file. Powering off the printer and restarting the computer or Print Spooler service clears stuck entries.",
      },
    ],
    seoTitle: "Printing Problems & Print Queue Troubleshooting",
    seoDescription:
      "Fix stuck print jobs, unresponsive queues, and paper-size mismatch pauses across Windows and macOS.",
  },
  {
    id: "svc-scanner",
    slug: "scanner-configuration",
    title: "Scanner Configuration",
    category: "scanning-issues",
    categoryLabel: "Scanning issues",
    shortDescription:
      "Assistance with scanner setup, multifunction printer configuration and scanning issues.",
    fullDescription:
      "Multifunction printers often print reliably while their scanner fails to appear in scanning utilities. Scanning relies on separate bidirectional protocols (such as WIA, TWAIN, ICA, or eSCL) and proper document feeder alignment.",
    supportScope: "Flatbed, ADF & scan-to-computer setup",
    operatingSystems: ["Windows", "macOS", "Linux"],
    imageGallery: [
      {
        src: "/images/products/pf-m480-front.webp",
        alt: "All-in-one multifunction printer with flatbed scanner and top ADF",
        label: "Multifunction View",
      },
      {
        src: "/images/products/pf-m480-alt.webp",
        alt: "Side view of multifunction scanner lid and ADF assembly",
        label: "Scanner Angle",
      },
      {
        src: "/images/products/pf-m480-detail.webp",
        alt: "Automatic document feeder tray and control detail",
        label: "ADF Detail",
      },
    ],
    commonSymptoms: [
      "Printer prints normally, but scanning software reports 'Scanner not found'",
      "Scan-to-Computer button on the printer screen returns a connection error",
      "Automatic Document Feeder (ADF) pulls skewed pages or leaves black vertical streaks",
      "Scanned PDFs save with blank pages or incorrect orientation",
    ],
    possibleCauses: [
      "Only a basic print driver was installed without the accompanying scan driver or ICA/WIA component",
      "Firewall rules blocking inbound scanner responses over Wi-Fi",
      "Dust or correction-fluid residue on the narrow ADF glass strip",
    ],
    troubleshootingSteps: [
      "Test scanning via your operating system's built-in tool (Windows Scan / Windows Fax and Scan, or macOS Image Capture) to isolate app issues.",
      "Ensure the computer and multifunction printer sit on the same private network rather than a guest VLAN.",
      "Check if your model requires the manufacturer's full scan utility for front-panel Scan-to-Computer shortcuts.",
      "Gently clean both the main flatbed glass and the narrow ADF slit glass with a lint-free microfiber cloth.",
    ],
    whenToRequestSupport:
      "If built-in OS scan tools still fail to detect the scanner over both Wi-Fi and USB, submit a support request with your multifunction model and OS.",
    officialDriverNote:
      "Full-feature multifunction software suites from the manufacturer often bundle required TWAIN/WIA or macOS ICA scanner modules.",
    relatedServices: ["driver-installation", "wireless-printer-setup", "printer-installation"],
    faqs: [
      {
        question: "Why does flatbed scanning look clean while ADF scans show a vertical line?",
        answer:
          "The ADF feeds pages across a separate narrow glass strip beside the flatbed. Even a tiny speck of dust or ink on that strip causes a continuous vertical line.",
      },
    ],
    seoTitle: "Scanner Configuration & Multifunction Support",
    seoDescription:
      "Guidance for multifunction scanner setup, Scan-to-Computer errors, ADF streaks, and Windows/macOS scanner detection.",
  },
  {
    id: "svc-quality",
    slug: "print-quality-issues",
    title: "Print Quality Issues",
    category: "print-quality",
    categoryLabel: "Print quality",
    shortDescription:
      "Troubleshooting guidance for faded output, streaks, smudges and missing colours.",
    fullDescription:
      "Faded text, horizontal banding, missing colors, or toner smudges generally stem from clogged inkjet nozzles, unaligned printheads, low consumables, or mismatched media settings. Structured maintenance routines often restore crisp output without unnecessary waste.",
    supportScope: "Nozzle checks, alignment & media settings",
    operatingSystems: ["Windows", "macOS", "Printer Menu Controls"],
    imageGallery: [
      {
        src: "/images/products/pf-t300-front.webp",
        alt: "Refillable ink tank color printer with visible cyan, magenta, yellow, and black windows",
        label: "Color Tank View",
      },
      {
        src: "/images/products/pf-t300-alt.webp",
        alt: "Ink tank printer paper feed and side profile",
        label: "Side View",
      },
      {
        src: "/images/products/pf-t300-detail.webp",
        alt: "Close-up of translucent color ink tank windows",
        label: "Ink Window Detail",
      },
    ],
    commonSymptoms: [
      "Horizontal white lines or missing colors on inkjet photos and charts",
      "Double text edges or crooked vertical borders",
      "Faded grey prints or vertical toner smears on laser output",
      "Ink smudges along paper edges",
    ],
    possibleCauses: [
      "Dried or partially clogged printhead nozzles after periods of inactivity",
      "Printhead alignment drift after moving the printer or swapping cartridges",
      "Paper type in print dialog set to Plain Paper while printing on glossy photo stock (or vice versa)",
      "Low ink/toner level or worn imaging drum on laser units",
    ],
    troubleshootingSteps: [
      "Inspect ink tank windows or cartridge/toner status indicators for depleted channels.",
      "Run a Nozzle Check / Print Quality Diagnostic page from the printer's built-in maintenance menu.",
      "If gaps appear in the test grid, run one Printhead Cleaning cycle and wait 10 minutes before re-testing (avoid excessive back-to-back cleanings).",
      "Run the Printhead Alignment routine if text lines appear jagged or doubled.",
      "Match the paper type and quality setting in your print dialog to the physical paper loaded.",
    ],
    whenToRequestSupport:
      "If multiple missing-color gaps persist after two gentle cleaning cycles or laser smears repeat evenly down every page, submit a support request with details.",
    officialDriverNote:
      "Follow your manufacturer's exact maintenance intervals for ink-charging, drum cleaning, and fuser inspection.",
    relatedServices: ["printing-problems", "general-troubleshooting", "printer-installation"],
    faqs: [
      {
        question: "How many printhead cleanings should I run in a row?",
        answer:
          "Run one or two cleanings at most, allowing 10–15 minutes between passes for ink to settle. Excessive consecutive cleanings consume ink quickly without clearing dried blockages.",
      },
    ],
    seoTitle: "Print Quality Issues & Maintenance Guidance",
    seoDescription:
      "Resolve faded prints, horizontal banding, missing colors, and alignment issues on inkjet, ink tank, and laser printers.",
  },
  {
    id: "svc-general",
    slug: "general-troubleshooting",
    title: "General Printer Troubleshooting",
    category: "paper-feed-issues",
    categoryLabel: "Paper feed issues",
    shortDescription:
      "Practical assistance for common printer errors, paper feed problems and everyday technical issues.",
    fullDescription:
      "From misfeeding multiple sheets and stubborn paper jams to unexpected blinking status lights, everyday mechanical and configuration issues can interrupt workflow. Use safe inspection practices before forcing jammed paper or disassembling trays.",
    supportScope: "Paper jams, feed rollers & error checks",
    operatingSystems: ["All Operating Systems", "Hardware Level"],
    imageGallery: [
      {
        src: "/images/products/pf-t720-front.webp",
        alt: "Dual-tray multifunction printer with accessible front cassettes",
        label: "Front Tray View",
      },
      {
        src: "/images/products/pf-t720-alt.webp",
        alt: "Side view of multifunction printer paper path",
        label: "Paper Path Angle",
      },
      {
        src: "/images/products/pf-t720-detail.webp",
        alt: "Close-up of paper tray and front tank bay",
        label: "Tray & Feeder Detail",
      },
    ],
    commonSymptoms: [
      "Printer fails to pick up paper from the tray or pulls several sheets together",
      "Paper creases or stops inside the rear duplexer or front exit slot",
      "False 'Paper Jam' alert persists even after removing visible sheets",
      "Unfamiliar indicator light sequence on the front panel",
    ],
    possibleCauses: [
      "Damp, curled, or static-clinging paper stack not fanned prior to loading",
      "Side paper width guides pushed too tight or left too loose",
      "Tiny torn paper scrap lodged near a paper sensor flag",
      "Dust glaze on rubber pickup rollers reducing traction",
    ],
    troubleshootingSteps: [
      "Power off and unplug the printer before opening rear access doors or duplex units.",
      "Remove the paper stack, fan the edges lightly to break static cling, and align the side guides snugly without bowing the paper.",
      "Gently pull jammed sheets in the direction of normal paper travel using both hands to avoid tearing.",
      "Inspect the interior carefully with a flashlight for small torn paper fragments.",
      "Check the manufacturer manual to decode any remaining blinking LED pattern.",
    ],
    whenToRequestSupport:
      "If paper continues jamming immediately upon feed or an internal mechanical gear noise occurs, discontinue forcing sheets and submit a support request.",
    officialDriverNote:
      "Never use sharp metal tools near fusers or printhead carriages; consult your model's official service diagram for authorized access panels.",
    relatedServices: ["printing-problems", "print-quality-issues", "printer-installation"],
    faqs: [
      {
        question: "Should I pull jammed paper backward or forward?",
        answer:
          "Always pull slowly in the direction the paper normally feeds whenever possible, and check your model's rear duplex access panel first.",
      },
    ],
    seoTitle: "General Printer Troubleshooting & Paper Feed Support",
    seoDescription:
      "Safe steps for clearing paper jams, fixing multi-sheet misfeeds, and diagnosing everyday printer hardware errors.",
  },
];

export function getServiceBySlug(slug: string): SupportService | undefined {
  return services.find((svc) => svc.slug === slug);
}

export function getRelatedServices(current: SupportService, limit = 4): SupportService[] {
  const prioritized = current.relatedServices
    .map((slug) => getServiceBySlug(slug))
    .filter((s): s is SupportService => Boolean(s));
  const fallback = services.filter(
    (s) => s.id !== current.id && !prioritized.some((p) => p.id === s.id)
  );
  return [...prioritized, ...fallback].slice(0, limit);
}
