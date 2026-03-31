import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'ChainPulse Privacy Policy - Learn how we collect, use, and protect your personal information.',
  alternates: {
    canonical: '/privacy-policy',
  },
};

export default function PrivacyPolicyPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-3xl sm:text-4xl font-bold text-white mb-2">Privacy Policy</h1>
      <p className="text-dark-500 text-sm mb-8">Last updated: March 1, 2026</p>

      <div className="space-y-8 text-dark-300 leading-relaxed">
        <section>
          <h2 className="text-xl font-semibold text-white mb-3">1. Introduction</h2>
          <p>
            Welcome to ChainPulse (&quot;we,&quot; &quot;our,&quot; or &quot;us&quot;). We are committed to protecting your privacy and ensuring 
            the security of your personal information. This Privacy Policy explains how we collect, use, disclose, 
            and safeguard your information when you visit our website chainpulse.io (the &quot;Site&quot;), including any 
            other media form, media channel, mobile website, or mobile application related or connected thereto.
          </p>
          <p className="mt-3">
            Please read this Privacy Policy carefully. If you do not agree with the terms of this Privacy Policy, 
            please do not access the Site. By using the Site, you consent to the data practices described in this policy.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-white mb-3">2. Information We Collect</h2>
          
          <h3 className="text-lg font-medium text-dark-200 mb-2 mt-4">2.1 Personal Data</h3>
          <p>We may collect personally identifiable information that you voluntarily provide to us when you:</p>
          <ul className="list-disc pl-6 mt-2 space-y-1 text-dark-400">
            <li>Subscribe to our newsletter</li>
            <li>Fill out a contact form</li>
            <li>Leave comments on our articles</li>
            <li>Participate in surveys or promotions</li>
          </ul>
          <p className="mt-3">This information may include your name, email address, and any message content you provide.</p>

          <h3 className="text-lg font-medium text-dark-200 mb-2 mt-4">2.2 Automatically Collected Data</h3>
          <p>When you visit our Site, we may automatically collect certain information about your device and usage, including:</p>
          <ul className="list-disc pl-6 mt-2 space-y-1 text-dark-400">
            <li>IP address and geographic location</li>
            <li>Browser type and version</li>
            <li>Operating system</li>
            <li>Referring URLs and exit pages</li>
            <li>Pages viewed and time spent on pages</li>
            <li>Click patterns and navigation paths</li>
            <li>Date and time of visits</li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-white mb-3">3. How We Use Your Information</h2>
          <p>We use the information we collect for the following purposes:</p>
          <ul className="list-disc pl-6 mt-2 space-y-1 text-dark-400">
            <li>To deliver and maintain our website and content</li>
            <li>To send you newsletters and updates you have opted into</li>
            <li>To respond to your inquiries and provide customer support</li>
            <li>To analyze website usage and improve our content and user experience</li>
            <li>To detect, prevent, and address technical issues or security threats</li>
            <li>To comply with legal obligations</li>
            <li>To display personalized advertisements through third-party ad networks</li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-white mb-3">4. Cookies and Tracking Technologies</h2>
          <p>
            We use cookies, web beacons, pixels, and similar tracking technologies to collect information about 
            your browsing activity. Cookies are small data files stored on your device that help us improve your 
            experience on our Site.
          </p>
          <h3 className="text-lg font-medium text-dark-200 mb-2 mt-4">Types of Cookies We Use:</h3>
          <ul className="list-disc pl-6 mt-2 space-y-2 text-dark-400">
            <li><strong className="text-dark-200">Essential Cookies:</strong> Necessary for the basic functionality of the Site, such as navigation and access to secure areas.</li>
            <li><strong className="text-dark-200">Analytics Cookies:</strong> Help us understand how visitors interact with our Site by collecting information anonymously (e.g., Google Analytics).</li>
            <li><strong className="text-dark-200">Advertising Cookies:</strong> Used to deliver relevant advertisements to you. These cookies track your browsing activity across websites (e.g., Google AdSense).</li>
            <li><strong className="text-dark-200">Preference Cookies:</strong> Remember your settings and preferences to enhance your experience.</li>
          </ul>
          <p className="mt-3">
            You can control cookies through your browser settings. However, disabling cookies may limit your 
            ability to use certain features of the Site.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-white mb-3">5. Third-Party Services</h2>
          
          <h3 className="text-lg font-medium text-dark-200 mb-2 mt-4">5.1 Google AdSense</h3>
          <p>
            We use Google AdSense to display advertisements on our Site. Google AdSense uses cookies and web 
            beacons to serve ads based on your prior visits to our Site and other websites. Google&apos;s use of 
            advertising cookies enables it and its partners to serve ads based on your visit to our Site and/or 
            other sites on the Internet. You may opt out of personalized advertising by visiting 
            Google&apos;s Ads Settings (ads.google.com/settings).
          </p>

          <h3 className="text-lg font-medium text-dark-200 mb-2 mt-4">5.2 Google Analytics</h3>
          <p>
            We use Google Analytics to analyze website traffic and usage patterns. Google Analytics collects 
            information anonymously and reports website trends without identifying individual visitors. You can 
            opt out of Google Analytics by installing the Google Analytics Opt-out Browser Add-on.
          </p>

          <h3 className="text-lg font-medium text-dark-200 mb-2 mt-4">5.3 Social Media Platforms</h3>
          <p>
            Our Site contains links to social media platforms (Twitter/X, Discord, Telegram, GitHub). These 
            platforms have their own privacy policies, and we encourage you to review them before interacting 
            with those services.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-white mb-3">6. Data Sharing and Disclosure</h2>
          <p>We do not sell, trade, or rent your personal information to third parties. We may share your data in the following circumstances:</p>
          <ul className="list-disc pl-6 mt-2 space-y-1 text-dark-400">
            <li><strong className="text-dark-200">Service Providers:</strong> With trusted third-party services that assist us in operating our website (e.g., hosting, analytics, email delivery).</li>
            <li><strong className="text-dark-200">Legal Requirements:</strong> When required by law, regulation, or legal process.</li>
            <li><strong className="text-dark-200">Protection:</strong> To protect the rights, property, or safety of ChainPulse, our users, or others.</li>
            <li><strong className="text-dark-200">Business Transfers:</strong> In connection with a merger, acquisition, or sale of assets.</li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-white mb-3">7. Data Security</h2>
          <p>
            We implement reasonable security measures to protect your personal information from unauthorized 
            access, alteration, disclosure, or destruction. However, no method of transmission over the Internet 
            or electronic storage is 100% secure, and we cannot guarantee absolute security.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-white mb-3">8. Your Rights</h2>
          <p>Depending on your jurisdiction, you may have the following rights regarding your personal data:</p>
          <ul className="list-disc pl-6 mt-2 space-y-1 text-dark-400">
            <li>The right to access your personal data</li>
            <li>The right to rectify inaccurate data</li>
            <li>The right to request deletion of your data</li>
            <li>The right to restrict or object to processing</li>
            <li>The right to data portability</li>
            <li>The right to withdraw consent at any time</li>
          </ul>
          <p className="mt-3">To exercise any of these rights, please contact us at contact@chainpulse.io.</p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-white mb-3">9. Children&apos;s Privacy</h2>
          <p>
            Our Site is not directed to individuals under the age of 18. We do not knowingly collect personal 
            information from children. If you become aware that a child has provided us with personal data, 
            please contact us so we can take appropriate action.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-white mb-3">10. Changes to This Policy</h2>
          <p>
            We may update this Privacy Policy from time to time. Any changes will be posted on this page with 
            an updated &quot;Last updated&quot; date. We encourage you to review this policy periodically to stay informed 
            about how we protect your information.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-white mb-3">11. Contact Us</h2>
          <p>
            If you have any questions or concerns about this Privacy Policy, please contact us at:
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
