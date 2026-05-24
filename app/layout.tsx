import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Discord Voice Meeting Recorder — Auto-transcribe your Discord calls",
  description: "Bot that joins Discord voice channels, records audio, and generates transcripts with OpenAI Whisper. $18/mo."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="9b966dff-21c2-4957-84e5-4aa386ebb5ff"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] min-h-screen font-sans antialiased">
        {children}
      </body>
    </html>
  );
}
