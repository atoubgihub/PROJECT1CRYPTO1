import { Metadata } from 'next';
import ContactForm from '@/components/ContactForm';

export const metadata: Metadata = {
  title: 'Contact Us',
  description: 'Get in touch with the ChainPulse team. We welcome your questions, feedback, and collaboration proposals.',
  alternates: {
    canonical: '/contact',
  },
};

export default function ContactPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-3xl sm:text-4xl font-bold text-white mb-4">Contact Us</h1>
      <p className="text-dark-400 mb-12 max-w-2xl">
        We&apos;d love to hear from you. Whether you have a question about our content, want to suggest a topic, 
        report an issue, or explore collaboration opportunities — our team is here to help.
      </p>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
        {/* Form */}
        <div className="lg:col-span-3">
          <div className="bg-dark-900 border border-dark-800/50 rounded-xl p-6 sm:p-8">
            <h2 className="text-xl font-semibold text-white mb-6">Send Us a Message</h2>
            <ContactForm />
          </div>
        </div>

        {/* Contact Info */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-dark-900 border border-dark-800/50 rounded-xl p-6">
            <h3 className="text-white font-semibold mb-4">Other Ways to Reach Us</h3>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 bg-primary-500/20 rounded-lg flex items-center justify-center text-primary-400 flex-shrink-0">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                    <polyline points="22,6 12,13 2,6" />
                  </svg>
                </div>
                <div>
                  <p className="text-dark-300 text-sm font-medium">Email</p>
                  <p className="text-dark-500 text-sm">contact@chainpulse.io</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 bg-primary-500/20 rounded-lg flex items-center justify-center text-primary-400 flex-shrink-0">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
                </div>
                <div>
                  <p className="text-dark-300 text-sm font-medium">Twitter / X</p>
                  <p className="text-dark-500 text-sm">@ChainPulse</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 bg-primary-500/20 rounded-lg flex items-center justify-center text-primary-400 flex-shrink-0">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M11.944 0A12 12 0 000 12a12 12 0 0012 12 12 12 0 0012-12A12 12 0 0012 0a12 12 0 00-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 01.171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.479.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/></svg>
                </div>
                <div>
                  <p className="text-dark-300 text-sm font-medium">Telegram</p>
                  <p className="text-dark-500 text-sm">t.me/ChainPulse</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-dark-900 border border-dark-800/50 rounded-xl p-6">
            <h3 className="text-white font-semibold mb-3">Response Time</h3>
            <p className="text-dark-400 text-sm leading-relaxed">
              We typically respond to all inquiries within 24–48 hours during business days. 
              For urgent matters, please reach out via our social media channels for faster response.
            </p>
          </div>

          <div className="bg-dark-900 border border-dark-800/50 rounded-xl p-6">
            <h3 className="text-white font-semibold mb-3">Content Collaboration</h3>
            <p className="text-dark-400 text-sm leading-relaxed">
              Interested in guest posting, partnerships, or content collaboration? We&apos;re always open to 
              working with talented writers and crypto projects. Please include &quot;Collaboration&quot; in your message subject.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
