"use client";
import { useEffect } from "react";
import { Html5QrcodeScanner } from "html5-qrcode";

export default function Scanner({
  onScan,
}: {
  onScan: (code: string) => void;
}) {
  useEffect(() => {
    const scanner = new Html5QrcodeScanner(
      "reader",
      { fps: 10, qrbox: { width: 250, height: 250 } },
      /* verbose= */ false,
    );

    scanner.render(
      (decodedText) => {
        onScan(decodedText);
        scanner.clear(); // Stop scanning after success
      },
      (error) => {
        /* ignore errors */
      },
    );

    return () => {
      scanner.clear().catch((e) => console.error(e));
    };
  }, [onScan]);

  return <div id="reader" className="w-full max-w-md mx-auto"></div>;
}
