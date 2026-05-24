export default function Page() {
  const checkoutUrl = process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#";

  return (
    <main className="max-w-3xl mx-auto px-6 py-20">
      {/* Hero */}
      <section className="text-center mb-20">
        <div className="inline-block bg-[#161b22] border border-[#30363d] rounded-full px-4 py-1 text-sm text-[#58a6ff] mb-6">
          Discord-native transcription
        </div>
        <h1 className="text-4xl font-bold text-white mb-4 leading-tight">
          Record &amp; transcribe your<br />
          <span className="text-[#58a6ff]">Discord voice meetings</span>
        </h1>
        <p className="text-[#8b949e] text-lg mb-8 max-w-xl mx-auto">
          A Discord bot that joins your voice channels, records audio, and delivers searchable transcripts — powered by OpenAI Whisper.
        </p>
        <a
          href={checkoutUrl}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-semibold px-8 py-3 rounded-lg transition-colors"
        >
          Get started — $18/mo
        </a>
        <ul className="mt-8 flex flex-col sm:flex-row justify-center gap-4 text-sm text-[#8b949e]">
          <li>✓ Auto-joins voice channels</li>
          <li>✓ Whisper-powered transcripts</li>
          <li>✓ Cancel anytime</li>
        </ul>
      </section>

      {/* Pricing */}
      <section className="mb-20">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Simple pricing</h2>
        <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-8 max-w-sm mx-auto text-center">
          <div className="text-[#58a6ff] font-semibold text-sm uppercase tracking-wide mb-2">Pro</div>
          <div className="text-5xl font-bold text-white mb-1">$18</div>
          <div className="text-[#8b949e] text-sm mb-6">per month</div>
          <ul className="text-left space-y-3 mb-8 text-sm">
            <li className="flex items-start gap-2">
              <span className="text-[#58a6ff] mt-0.5">✓</span>
              <span>Unlimited voice channel recordings</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-[#58a6ff] mt-0.5">✓</span>
              <span>OpenAI Whisper transcription</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-[#58a6ff] mt-0.5">✓</span>
              <span>Dashboard to manage recordings</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-[#58a6ff] mt-0.5">✓</span>
              <span>Up to 5 Discord servers</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-[#58a6ff] mt-0.5">✓</span>
              <span>Export transcripts as TXT or JSON</span>
            </li>
          </ul>
          <a
            href={checkoutUrl}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-semibold py-3 rounded-lg transition-colors"
          >
            Subscribe now
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="mb-20">
        <h2 className="text-2xl font-bold text-white text-center mb-8">FAQ</h2>
        <div className="space-y-6">
          <div className="bg-[#161b22] border border-[#30363d] rounded-lg p-6">
            <h3 className="font-semibold text-white mb-2">How does the bot join my voice channel?</h3>
            <p className="text-[#8b949e] text-sm">After subscribing, you invite the bot to your Discord server. Use the <code className="text-[#58a6ff]">/record</code> slash command in any voice channel and the bot joins automatically, starts recording, and leaves when you run <code className="text-[#58a6ff]">/stop</code>.</p>
          </div>
          <div className="bg-[#161b22] border border-[#30363d] rounded-lg p-6">
            <h3 className="font-semibold text-white mb-2">How accurate are the transcripts?</h3>
            <p className="text-[#8b949e] text-sm">Transcripts are generated using OpenAI Whisper, which achieves near-human accuracy for clear audio. Quality depends on microphone quality and background noise. Speaker labels are included when possible.</p>
          </div>
          <div className="bg-[#161b22] border border-[#30363d] rounded-lg p-6">
            <h3 className="font-semibold text-white mb-2">Can I cancel my subscription?</h3>
            <p className="text-[#8b949e] text-sm">Yes, cancel anytime from your billing portal with no questions asked. You keep access until the end of your billing period and can export all your recordings and transcripts before cancelling.</p>
          </div>
        </div>
      </section>

      <footer className="text-center text-[#8b949e] text-sm border-t border-[#30363d] pt-8">
        <p>&copy; {new Date().getFullYear()} Discord Voice Meeting Recorder. Built for gaming companies &amp; Discord-native startups.</p>
      </footer>
    </main>
  );
}
