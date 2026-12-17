import type { TroubleshootingGuide } from "@/types";

export const troubleshootingGuides: TroubleshootingGuide[] = [
  {
    id: "printer-offline",
    slug: "printer-offline",
    title: "Printer Showing Offline",
    category: "printing-errors",
    categoryLabel: "Printing Errors",
    problemDescription:
      "Your computer reports the printer as 'Offline' even though the machine is powered on and lights appear normal.",
    commonSymptoms: [
      "Print queue displays 'Offline' or 'Printer not responding'",
      "Documents remain pending indefinitely without waking the printer",
      "Printing worked previously but stopped after a router or PC restart",
    ],
    possibleCauses: [
      "'Use Printer Offline' enabled inside the Windows print queue",
      "Printer IP address changed on the local Wi-Fi router",
      "Loose USB cable or printer selected on an inactive WSD port",
    ],
    safeInitialChecks: [
      "Confirm the printer is powered on and connected to the same Wi-Fi network or USB port.",
      "Check the printer display or LED panel for out-of-paper or open-cover indicators.",
    ],
    stepByStepGuidance: [
      "Open Printers & Scanners (Windows) or Printers & Scanners (macOS) and select your active printer queue.",
      "On Windows, open the print queue, click 'Printer', and uncheck 'Use Printer Offline' and 'Pause Printing'.",
      "Power-cycle the printer (wait 30 seconds before turning back on) and restart your computer.",
      "If using Wi-Fi, print a network status sheet from the printer to confirm it has a valid local IP address.",
      "Remove duplicate inactive printer entries and re-add the device if the port remains unreachable.",
    ],
    modelLimitations:
      "Exact menu labels for printing a network configuration page vary by manufacturer and model series.",
    relatedServiceSlug: "printer-offline-issues",
    relatedServiceTitle: "Printer Offline Issues",
  },
  {
    id: "printer-not-responding",
    slug: "printer-not-responding",
    title: "Printer Not Printing / Not Responding",
    category: "printing-errors",
    categoryLabel: "Printing Errors",
    problemDescription:
      "You click Print, but no paper feeds through or the print job disappears without output.",
    commonSymptoms: [
      "Jobs pile up in 'Spooling' or 'Error' state",
      "No mechanical sound comes from the printer after sending a page",
      "Wrong default destination (such as a PDF printer) captures the document",
    ],
    possibleCauses: [
      "Stalled print spooler job blocking subsequent documents",
      "Incorrect default printer selected in the application print dialog",
      "Paper size mismatch waiting for confirmation on the printer panel",
    ],
    safeInitialChecks: [
      "Confirm the intended physical printer—not 'Print to PDF'—is selected before clicking Print.",
      "Check that paper is loaded and the tray guides match the document size (Letter vs. A4).",
    ],
    stepByStepGuidance: [
      "Open the active print queue and cancel all stalled documents.",
      "Power off the printer, wait 30 seconds, and power it back on.",
      "On Windows, restart the 'Print Spooler' service via Services if a job refuses to clear.",
      "Print a single plain-text test page to confirm the queue is functioning normally.",
    ],
    modelLimitations:
      "Some multifunction units pause all queues if a fax memory or cartridge error requires dismissal on the front panel.",
    relatedServiceSlug: "printing-problems",
    relatedServiceTitle: "Printing Problems",
  },
  {
    id: "printer-not-detected",
    slug: "printer-not-detected",
    title: "Printer Not Detected by Computer",
    category: "setup-and-installation",
    categoryLabel: "Setup & Installation",
    problemDescription:
      "Your Windows PC, Mac, or phone cannot locate the printer when scanning for new devices.",
    commonSymptoms: [
      "Setup wizard loops on 'Searching for printers' without results",
      "USB connection produces no device chime or entry in Device Manager",
      "Phone cannot discover the wireless printer on the local network",
    ],
    possibleCauses: [
      "Computer is connected to a guest Wi-Fi, mobile hotspot, or active VPN",
      "Router AP/Client isolation blocks local mDNS/Bonjour discovery",
      "Faulty USB cable or unpowered passive USB hub",
    ],
    safeInitialChecks: [
      "Disconnect any VPN temporarily and verify both devices share the exact same Wi-Fi SSID.",
      "For USB setups, plug the cable directly into a rear/chassis computer port rather than a dock.",
    ],
    stepByStepGuidance: [
      "Ensure the printer wireless radio is turned on (look for a steady Wi-Fi indicator, not a blinking setup light).",
      "Try a different known-good USB-B or USB-C data cable if connecting wired.",
      "On Windows or macOS, use 'Add Printer' -> 'Add by IP address' using the IP shown on the printer's network sheet.",
      "Install the manufacturer's verified setup package if the OS cannot identify the model automatically.",
    ],
    modelLimitations:
      "Enterprise and campus Wi-Fi networks often block peer-to-peer printer discovery by policy; USB or IT-assigned IP printing may be required.",
    relatedServiceSlug: "printer-installation",
    relatedServiceTitle: "Printer Setup and Installation",
  },
  {
    id: "wifi-connection-failures",
    slug: "wifi-connection-failures",
    title: "Wi-Fi Connection Failures & Dropouts",
    category: "wireless-connectivity",
    categoryLabel: "Wireless Connectivity",
    problemDescription:
      "The printer refuses to join your wireless network or disconnects repeatedly after idle periods.",
    commonSymptoms: [
      "Wireless password rejected or setup times out during network join",
      "Blinking blue/amber Wi-Fi indicator light on the printer",
      "Printer loses connection every few hours or overnight",
    ],
    possibleCauses: [
      "2.4 GHz-only printer attempting to join a 5 GHz-only router band",
      "Weak Wi-Fi signal strength at the printer's physical location",
      "Router band steering or aggressive power-saving disconnects",
    ],
    safeInitialChecks: [
      "Verify your Wi-Fi password carefully (case-sensitive) and check whether 2.4 GHz is enabled on your router.",
      "Confirm the printer sits within reasonable range of the router or mesh node.",
    ],
    stepByStepGuidance: [
      "Reset the printer's network settings using the manufacturer's wireless reset sequence to clear stale profiles.",
      "Re-run the wireless setup wizard from the printer display or via the manufacturer's setup app.",
      "Assign a DHCP reservation in your router settings so the printer keeps a consistent local IP address.",
      "If drops continue in a busy radio environment, test an Ethernet cable if your printer includes an RJ-45 port.",
    ],
    modelLimitations:
      "Wireless reset button combinations differ across models; consult your manufacturer documentation before resetting.",
    relatedServiceSlug: "wireless-printer-setup",
    relatedServiceTitle: "Wireless Printer Setup",
  },
  {
    id: "paper-jams",
    slug: "paper-jams",
    title: "Paper Jams & Paper Feed Problems",
    category: "paper-feed-issues",
    categoryLabel: "Paper Feed Issues",
    problemDescription:
      "Pages jam inside the tray, fail to pick up, or multiple sheets feed at once.",
    commonSymptoms: [
      "Paper stops halfway out of the exit slot or inside the duplexer",
      "Pickup rollers spin without grabbing the top sheet",
      "Persistent 'Paper Jam' alert with no visible sheet",
    ],
    possibleCauses: [
      "Curled, damp, or un-fanned paper stack",
      "Paper guides set unevenly or tray overfilled above the max mark",
      "Dust buildup on rubber pickup rollers or torn scraps near a sensor",
    ],
    safeInitialChecks: [
      "Power off and unplug the printer before reaching into rear doors or duplex trays.",
      "Never pull paper forcefully against gear resistance.",
    ],
    stepByStepGuidance: [
      "Open the rear access door or duplexer first, then gently withdraw jammed sheets in the feed direction using both hands.",
      "Inspect the interior with a flashlight for small torn paper corners.",
      "Remove the paper stack, fan it gently, load fresh flat sheets, and snug the width guides cleanly.",
      "Wipe accessible rubber feed rollers lightly with a lint-free cloth dampened with distilled water and let dry completely.",
    ],
    modelLimitations:
      "Do not touch internal laser fuser rollers or inkjet encoder strips while clearing paper paths.",
    relatedServiceSlug: "general-troubleshooting",
    relatedServiceTitle: "General Printer Troubleshooting",
  },
  {
    id: "print-queue-problems",
    slug: "print-queue-problems",
    title: "Print Queue & Spooler Errors",
    category: "printing-errors",
    categoryLabel: "Printing Errors",
    problemDescription:
      "Documents freeze in the operating system print spooler or cannot be deleted from the queue.",
    commonSymptoms: [
      "Queue shows 'Deleting' indefinitely",
      "Error pops up immediately when opening Print dialogs",
      "High CPU usage from the system print spooler process",
    ],
    possibleCauses: [
      "Locked temporary spool file (.SPL / .SHD) from a crashed print job",
      "Conflicting legacy printer drivers loaded into the spooler",
    ],
    safeInitialChecks: [
      "Save any open documents before restarting system print services.",
      "Cancel pending jobs from the printer's own front screen if available.",
    ],
    stepByStepGuidance: [
      "Close the application that sent the stalled print job.",
      "On Windows, open Services, stop 'Print Spooler', clear stalled files if comfortable or reboot the PC, then ensure Print Spooler is running.",
      "On macOS, reset the printing system only as a last resort if all queues are corrupted (note: this removes all configured printers).",
      "Re-test with a lightweight single-page document.",
    ],
    modelLimitations:
      "Resetting the macOS printing system removes all installed printers and scanners, so re-adding them will be required.",
    relatedServiceSlug: "printing-problems",
    relatedServiceTitle: "Printing Problems",
  },
  {
    id: "driver-installation-failures",
    slug: "driver-installation-failures",
    title: "Driver Installation Failures",
    category: "driver-and-software",
    categoryLabel: "Driver & Software",
    problemDescription:
      "Printer software stops mid-installation, cannot find the USB/network unit, or fails OS compatibility checks.",
    commonSymptoms: [
      "Installer exits with a generic setup failure or timeout",
      "Printer appears only as an unconfigured device or missing scanner capability",
      "Recent OS upgrade broke older printer software",
    ],
    possibleCauses: [
      "Downloading a driver intended for an older OS version or wrong CPU architecture",
      "Corrupted remnants from a previous installation",
      "Overly restrictive local security software blocking discovery ports",
    ],
    safeInitialChecks: [
      "Verify your exact printer model number on the chassis label and your current OS version.",
      "Download drivers exclusively from the official printer manufacturer website.",
    ],
    stepByStepGuidance: [
      "Uninstall incomplete printer software entries from Apps & Features (Windows) or Applications (macOS).",
      "Remove broken printer queues from system settings and restart your computer.",
      "Run the freshly downloaded official manufacturer installer.",
      "If a full suite fails, test adding the printer using your OS's built-in class/IPP driver for core printing.",
    ],
    modelLimitations:
      "Very old printer models may no longer receive updated proprietary drivers for the latest OS releases; OS generic class drivers may offer basic printing only.",
    relatedServiceSlug: "driver-installation",
    relatedServiceTitle: "Driver Installation",
  },
  {
    id: "scanner-errors",
    slug: "scanner-errors",
    title: "Scanner Not Working or Not Found",
    category: "scanning-issues",
    categoryLabel: "Scanning Issues",
    problemDescription:
      "Your multifunction printer prints normally, but scanning fails to launch or displays a communication error.",
    commonSymptoms: [
      "'Cannot communicate with scanner' error in scan apps",
      "Front-panel Scan-to-Computer button lists no computer destinations",
      "ADF scans show vertical streaks or fail to detect loaded pages",
    ],
    possibleCauses: [
      "OS installed a print-only driver without WIA/TWAIN/ICA scan support",
      "Scan-to-Computer background listener disabled or blocked by firewall",
      "Dirty ADF slit glass strip",
    ],
    safeInitialChecks: [
      "Test scanning directly from Windows Scan or macOS Image Capture to separate hardware from app errors.",
      "Confirm the scanner lid closes flat and ADF paper sits flush against the feeder guides.",
    ],
    stepByStepGuidance: [
      "Verify your multifunction printer is reachable on the same private network or via USB.",
      "Install the manufacturer's official full-feature software/scanner package if Scan-to-Computer is missing.",
      "Check firewall permissions if wireless scanning fails while USB scanning works.",
      "Clean the flatbed and narrow ADF glass gently with a soft lint-free cloth.",
    ],
    modelLimitations:
      "Scan-to-Email and Scan-to-Network-Folder setups require router/SMTP or SMB credentials specific to your environment.",
    relatedServiceSlug: "scanner-configuration",
    relatedServiceTitle: "Scanner Configuration",
  },
  {
    id: "poor-print-quality",
    slug: "poor-print-quality",
    title: "Poor Print Quality, Streaks & Faded Pages",
    category: "print-quality",
    categoryLabel: "Print Quality",
    problemDescription:
      "Output shows missing colors, horizontal banding, faint text, toner smudges, or crooked lines.",
    commonSymptoms: [
      "Banding across graphics or one color channel completely missing",
      "Text appears doubled or slightly misaligned",
      "Black or colored streaks repeat down the length of laser prints",
    ],
    possibleCauses: [
      "Partially clogged inkjet nozzles or low ink/toner supply",
      "Incorrect paper type selected in print settings",
      "Worn laser drum or dirty internal paper path",
    ],
    safeInitialChecks: [
      "Check ink windows or toner status before running cleaning cycles.",
      "Verify you are not printing in 'Draft' or 'Toner Save' mode unintentionally.",
    ],
    stepByStepGuidance: [
      "Print a Nozzle Check or Print Quality Diagnostic page from the printer menu.",
      "Run a single Printhead Cleaning cycle if bands or gaps appear, then wait 10–15 minutes before checking again.",
      "Run Printhead Alignment if vertical lines look jagged or text shadows appear.",
      "Confirm media selection in the Print dialog matches the loaded paper weight and finish.",
    ],
    modelLimitations:
      "If printhead nozzles remain blocked after two spaced cleanings or a laser drum shows physical scratches, hardware servicing or cartridge replacement per manufacturer specs may be required.",
    relatedServiceSlug: "print-quality-issues",
    relatedServiceTitle: "Print Quality Issues",
  },
];

export function getGuideBySlug(slug: string): TroubleshootingGuide | undefined {
  return troubleshootingGuides.find((guide) => guide.slug === slug);
}

/** Guides that point at a service first, then other guides in the same issue category. */
export function getGuidesForService(service: {
  slug: string;
  category: TroubleshootingGuide["category"];
}): TroubleshootingGuide[] {
  const direct = troubleshootingGuides.filter((g) => g.relatedServiceSlug === service.slug);
  const sameCategory = troubleshootingGuides.filter(
    (g) => g.category === service.category && !direct.includes(g)
  );
  return [...direct, ...sameCategory].slice(0, 4);
}

export function getRelatedGuides(current: TroubleshootingGuide, limit = 3): TroubleshootingGuide[] {
  const sameCategory = troubleshootingGuides.filter(
    (g) => g.id !== current.id && g.category === current.category
  );
  const others = troubleshootingGuides.filter(
    (g) => g.id !== current.id && g.category !== current.category
  );
  return [...sameCategory, ...others].slice(0, limit);
}
