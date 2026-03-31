import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Terms & Conditions',
  description: 'ChainPulse Terms and Conditions - Rules for using our website, content disclaimer, and limitation of liability.',
  alternates: {
    canonical: '/terms',
  },
};

export default function TermsPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-3xl sm:text-4xl font-bold text-white mb-2">Terms &amp; Conditions</h1>
      <p className="text-dark-500 text-sm mb-8">Last updated: March 1, 2026</p>

      <div className="space-y-8 text-dark-300 leading-relaxed">
        <section>
          <h2 className="text-xl font-semibold text-white mb-3">1. Agreement to Terms</h2>
          <p>
            By accessing and using ChainPulse (&quot;the Site&quot;), operated at chainpulse.io, you agree to be bound by these 
            Terms and Conditions (&quot;Terms&quot;). If you do not agree to all of these Terms, you are prohibited from using 
            the Site and must discontinue use immediately.
          </p>
          <p className="mt-3">
            We reserve the right to modify these Terms at any time. Changes will be effective immediately upon posting 
            on this page. Your continued use of the Site after any changes constitutes your acceptance of the new Terms.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-white mb-3">2. Use of the Site</h2>
          <p>You agree to use the Site only for lawful purposes and in a manner that does not:</p>
          <ul className="list-disc pl-6 mt-2 space-y-1 text-dark-400">
            <li>Violate any applicable local, state, national, or international law or regulation</li>
            <li>Infringe upon the rights of others, including intellectual property rights</li>
            <li>Transmit any harmful, offensive, or objectionable content</li>
            <li>Attempt to gain unauthorized access to any part of the Site or its systems</li>
            <li>Interfere with or disrupt the Site&apos;s infrastructure or services</li>
            <li>Scrape, harvest, or collect data from the Site without our express permission</li>
            <li>Impersonate any person or entity, or misrepresent your affiliation</li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-white mb-3">3. Content Disclaimer — Not Financial Advice</h2>
          <div className="bg-accent-500/10 border border-accent-500/20 rounded-xl p-6 mb-4">
            <p className="text-accent-400 font-medium mb-2">⚠️ Important Disclaimer</p>
            <p className="text-dark-300">
              All content on ChainPulse — including articles, guides, analysis, opinions, and any other material — 
              is provided for <strong className="text-white">informational and educational purposes only</strong>. 
              Nothing on this Site constitutes financial advice, investment advice, trading advice, legal advice, 
              or any other form of professional advice.
            </p>
          </div>
          <p>
            Cryptocurrency and blockchain investments are inherently risky and volatile. The value of cryptocurrencies 
            can fluctuate significantly, and you may lose some or all of your investment. Past performance is not 
            indicative of future results.
          </p>
          <p className="mt-3">
            You should always conduct your own research (DYOR) and consult with qualified financial, legal, and tax 
            professionals before making any investment decisions. ChainPulse and its authors are not responsible for 
            any financial losses incurred as a result of acting on information provided on this Site.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-white mb-3">4. Intellectual Property</h2>
          <p>
            All content on the Site, including but not limited to text, graphics, logos, icons, images, audio clips, 
            digital downloads, and software, is the property of ChainPulse or its content creators and is protected 
            by international copyright laws.
          </p>
          <p className="mt-3">You may:</p>
          <ul className="list-disc pl-6 mt-2 space-y-1 text-dark-400">
            <li>View and read content for personal, non-commercial use</li>
            <li>Share links to our articles on social media with proper attribution</li>
            <li>Quote brief excerpts with attribution and a link back to the original article</li>
          </ul>
          <p className="mt-3">You may not:</p>
          <ul className="list-disc pl-6 mt-2 space-y-1 text-dark-400">
            <li>Reproduce, distribute, or republish any content without written permission</li>
            <li>Modify, adapt, or create derivative works from our content</li>
            <li>Use our content for commercial purposes without authorization</li>
            <li>Remove any copyright or proprietary notices</li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-white mb-3">5. Third-Party Links</h2>
          <p>
            The Site may contain links to third-party websites, services, or resources that are not owned or 
            controlled by ChainPulse. We have no control over, and assume no responsibility for, the content, 
            privacy policies, or practices of any third-party sites or services.
          </p>
          <p className="mt-3">
            We strongly advise you to read the terms and conditions and privacy policies of any third-party 
            websites you visit. Inclusion of any link does not imply endorsement by ChainPulse.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-white mb-3">6. User-Submitted Content</h2>
          <p>
            If you submit content to us (e.g., through contact forms, comments, or email), you grant ChainPulse a 
            non-exclusive, royalty-free, worldwide license to use, reproduce, and display such content in connection 
            with operating the Site. You represent that you own or have the necessary rights to submit such content.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-white mb-3">7. Limitation of Liability</h2>
          <p>
            To the maximum extent permitted by applicable law, ChainPulse and its owners, operators, employees, 
            affiliates, and agents shall not be liable for any indirect, incidental, special, consequential, or 
            punitive damages, including but not limited to:
          </p>
          <ul className="list-disc pl-6 mt-2 space-y-1 text-dark-400">
            <li>Loss of profits, data, or other intangible losses</li>
            <li>Financial losses from cryptocurrency investments made based on our content</li>
            <li>Damages resulting from unauthorized access to or alteration of your data</li>
            <li>Any errors, inaccuracies, or omissions in our content</li>
            <li>Service interruptions or inability to access the Site</li>
          </ul>
          <p className="mt-3">
            This limitation of liability applies whether the damages are based on warranty, contract, tort, 
            negligence, strict liability, or any other legal theory, even if we have been advised of the 
            possibility of such damages.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-white mb-3">8. Indemnification</h2>
          <p>
            You agree to indemnify and hold harmless ChainPulse and its officers, directors, employees, and agents 
            from any claims, damages, losses, liabilities, and expenses (including legal fees) arising out of or 
            related to your use of the Site or violation of these Terms.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-white mb-3">9. Disclaimer of Warranties</h2>
          <p>
            The Site and its content are provided on an &quot;as is&quot; and &quot;as available&quot; basis without warranties of any 
            kind, either express or implied. We do not guarantee that the Site will be uninterrupted, error-free, 
            secure, or free of viruses or other harmful components.
          </p>
          <p className="mt-3">
            We make no warranties or representations about the accuracy, reliability, completeness, or timeliness 
            of the content, services, software, text, graphics, or links provided on or through the Site.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-white mb-3">10. Advertising</h2>
          <p>
            The Site displays advertisements provided by third-party advertising networks, including Google AdSense. 
            These advertisements are clearly marked and are not endorsed by ChainPulse. We are not responsible for 
            the content, accuracy, or practices of advertisers. Any interactions with advertisers, including 
            purchases or agreements, are solely between you and the advertiser.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-white mb-3">11. Governing Law</h2>
          <p>
            These Terms shall be governed by and construed in accordance with applicable laws, without regard to 
            conflict of law principles. Any disputes arising from these Terms or your use of the Site shall be 
            resolved through appropriate legal channels.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-white mb-3">12. Severability</h2>
          <p>
            If any provision of these Terms is found to be unenforceable or invalid, that provision shall be 
            limited or eliminated to the minimum extent necessary so that these Terms shall otherwise remain 
            in full force and effect.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-white mb-3">13. Contact Information</h2>
          <p>
            If you have any questions about these Terms and Conditions, please contact us at:
          </p>
          <div className="mt-3 bg-dark-900 border border-dark-800/50 rounded-xl p-4">
            <p className="text-dark-300">ChainPulse</p>
            <p className="text-dark-400 text-sm">Email: contact@chainpulse.io</p>
            <p className="text-dark-400 text-sm">Website: chainpulse.io</p>
          </div>
        </section>
      </div>
    </div>
  );
}
