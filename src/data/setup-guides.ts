import type { SetupSection } from "@/types";

export const setupSections: SetupSection[] = [
  {
    id: "initial-preparation",
    stepNumber: "01",
    title: "Initial Printer Preparation",
    summary:
      "Unpack the printer carefully on a flat, ventilated surface and remove every piece of protective shipping material before powering on.",
    checklist: [
      "Remove exterior and interior orange/blue shipping tape, cardboard spacers, and scanner lock tabs.",
      "Install starter ink cartridges, ink bottles, or toner cartridges strictly following the numbered bay labels.",
      "Load plain A4 or US Letter paper neatly into the input tray and adjust side width guides without bending the stack.",
    ],
    modelNote: "Exact cartridge latches and ink priming steps vary by printer family.",
  },
  {
    id: "power-and-cables",
    stepNumber: "02",
    title: "Power and Cable Connections",
    summary:
      "Provide clean power before linking data cables so the printer can complete its internal initialization cycle cleanly.",
    checklist: [
      "Seat the power cord firmly into the rear of the printer and plug directly into a reliable wall outlet.",
      "Press the power button and allow the printhead carriage or laser fuser to finish its startup calibration.",
      "Inspect the control panel for steady Ready status before starting computer setup.",
    ],
  },
  {
    id: "usb-connection",
    stepNumber: "03",
    title: "USB Connection",
    summary:
      "A direct USB cable provides the simplest point-to-point connection for single computers or environments without reliable Wi-Fi.",
    checklist: [
      "Use a shielded USB-B or USB-C data cable under 2–3 meters; avoid unpowered passive hubs.",
      "If using the manufacturer's setup installer, wait to plug in the USB cable until the software prompts you.",
      "Connect directly to a primary USB port on the desktop or laptop.",
    ],
  },
  {
    id: "wireless-connection",
    stepNumber: "04",
    title: "Wireless Connection",
    summary:
      "Connect the printer to your local Wi-Fi network so laptops, desktops, and mobile devices can share one print queue.",
    checklist: [
      "Verify your router's network name (SSID), password, and whether your printer requires a 2.4 GHz band.",
      "Use the printer's built-in Wireless Setup Wizard or WPS button (if supported by your router) within 2 minutes of activation.",
      "Confirm the Wi-Fi indicator light turns solid blue or white and print a network summary page.",
    ],
    modelNote:
      "Printers without an LCD display often enter Wi-Fi setup mode via a button hold for 3–5 seconds; check your model manual.",
  },
  {
    id: "driver-installation",
    stepNumber: "05",
    title: "Driver Installation",
    summary:
      "Drivers allow your operating system to communicate accurately with printer trays, duplexers, and color profiles.",
    checklist: [
      "Visit the printer manufacturer's official support website and enter your exact model number.",
      "Select your operating system version and download the verified driver or full-feature software package.",
      "Avoid third-party driver websites; use only official manufacturer portals or built-in OS queues.",
    ],
  },
  {
    id: "windows-setup",
    stepNumber: "06",
    title: "Adding a Printer on Windows",
    summary:
      "Register the connected printer in Windows Settings so every application can discover it.",
    checklist: [
      "Open Settings -> Bluetooth & devices -> Printers & scanners.",
      "Click 'Add device' and wait for your printer name to appear from USB or the local Wi-Fi network.",
      "If not listed automatically, choose 'Add manually' and select TCP/IP address using the IP from your printer's network page.",
    ],
  },
  {
    id: "macos-setup",
    stepNumber: "07",
    title: "Adding a Printer on macOS",
    summary:
      "Add your USB or network printer through macOS System Settings using AirPrint-compatible IPP or manufacturer drivers.",
    checklist: [
      "Open System Settings -> Printers & Scanners and click 'Add Printer, Scanner, or Fax...'.",
      "Select your printer under the Default tab (or enter its IP address under the IP tab if needed).",
      "Confirm the 'Use' dropdown lists AirPrint or your installed manufacturer driver, then click Add.",
    ],
  },
  {
    id: "test-page",
    stepNumber: "08",
    title: "Printing a Test Page",
    summary:
      "Verify alignment, ink/toner flow, and network routing before relying on the printer for larger jobs.",
    checklist: [
      "Open your printer's Properties (Windows) or Print Queue menu (macOS) and click 'Print Test Page'.",
      "Inspect the test page for crisp text, clean margins, and zero smudging or missing colors.",
      "Run a quick printhead alignment from the maintenance menu if vertical lines look uneven.",
    ],
  },
  {
    id: "scanner-setup",
    stepNumber: "09",
    title: "Basic Scanner Configuration",
    summary:
      "For multifunction printers, verify scanning works both from your computer and from the flatbed or document feeder.",
    checklist: [
      "Place a test page face-down on the flatbed glass aligned to the corner arrow mark.",
      "Open Windows Scan (Windows) or Image Capture (macOS) to test basic scan capture.",
      "To enable front-panel 'Scan to Computer' buttons, install the manufacturer's full scan utility and allow it through your local firewall.",
    ],
  },
];
