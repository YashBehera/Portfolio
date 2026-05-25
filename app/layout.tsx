import type { Metadata } from "next";
import { Dancing_Script, Baloo_2 } from "next/font/google";
import { SmoothScroll } from "@/components/SmoothScroll";
import "./globals.css";

const dancing = Dancing_Script({
  variable: "--font-dancing",
  subsets: ["latin"],
  weight: ["400", "700"],
});

const baloo = Baloo_2({
  variable: "--font-baloo",
  subsets: ["latin"],
  weight: ["400", "600", "800"],
});

export const metadata: Metadata = {
  title: "Yash Sharma - Portfolio",
  description: "Premium cinematic portfolio hero section",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${dancing.variable} ${baloo.variable}`}>
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <script dangerouslySetInnerHTML={{
          __html: `
          (function() {
            window.__js_errors = [];
            var log = function(msg) {
              window.__js_errors.push(msg);
              var el = document.getElementById('debug-error');
              if (el) el.innerText = window.__js_errors.join(' | ');
            };

            // Capture resource loading errors
            window.addEventListener('error', function(e) {
              if (e.target && (e.target.tagName === 'SCRIPT' || e.target.tagName === 'LINK')) {
                log("Failed to load resource: " + (e.target.src || e.target.href));
              } else {
                log("Runtime Error: " + (e.message || "Unknown error"));
              }
            }, true);

            // Capture unhandled rejections
            window.addEventListener('unhandledrejection', function(e) {
              log("Promise Rejected: " + (e.reason ? (e.reason.message || e.reason) : "Unknown reason"));
            });

            // Capture CSP violations
            document.addEventListener('securitypolicyviolation', function(e) {
              log("CSP Violation: " + e.blockedURI + " - " + e.violatedDirective);
            });

            // Lock console.error against overrides
            var originalError = console.error;
            var myErrorProxy = function() {
              var msg = Array.prototype.slice.call(arguments).map(function(x) {
                if (x instanceof Error) return x.message;
                if (typeof x === 'object') {
                  try { return JSON.stringify(x); } catch(err) { return String(x); }
                }
                return String(x);
              }).join(' ');

              if (msg && !msg.includes("React DevTools")) {
                log("Console Err: " + msg);
              }
              originalError.apply(console, arguments);
            };

            Object.defineProperty(console, 'error', {
              get: function() { return myErrorProxy; },
              set: function(val) { originalError = val; },
              configurable: true
            });

            // Lock console.warn against overrides
            var originalWarn = console.warn;
            var myWarnProxy = function() {
              var msg = Array.prototype.slice.call(arguments).join(' ');
              if (msg && !msg.includes("React DevTools")) {
                log("Console Warn: " + msg);
              }
              originalWarn.apply(console, arguments);
            };

            Object.defineProperty(console, 'warn', {
              get: function() { return myWarnProxy; },
              set: function(val) { originalWarn = val; },
              configurable: true
            });
          })();
        `}} />
      </head>
      <body className={`${dancing.variable} ${baloo.variable}`}>
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
