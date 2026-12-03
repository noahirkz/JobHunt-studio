// pdf.js worker entry. The worker has its own globals, so the polyfills must load here before pdf.js.
import "./polyfills.js";
export { WorkerMessageHandler } from "../vendor/pdfjs/pdf.worker.min.js";
