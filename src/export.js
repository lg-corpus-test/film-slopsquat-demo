// The line an AI assistant suggested. The package name was invented; see README.md.
import { exportToPdf } from "react-pdf-quick-export";

export function downloadInvoice(element) {
  return exportToPdf(element, { fileName: "invoice.pdf" });
}
