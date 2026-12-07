import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { Mail } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'How A Safe Space For Men collects, uses, and protects the information you share through our website, forms, events, and donations.',
  robots: {
    index: true,
    follow: true,
  },
};

const CONTACT_EMAIL = 'william@asafespaceformen.org';

const PrivacyPolicyPage = () => {
  return (
    <div className="min-h-screen bg-white pt-16">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16">

        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          Privacy Policy
        </h1>
        <p className="text-sm text-gray-500 mb-10">
          Last Updated: December 2026
        </p>

        <p className="text-lg text-gray-700 leading-relaxed mb-8">
          A Safe Space For Men (&ldquo;we,&rdquo; &ldquo;us,&rdquo; or &ldquo;our&rdquo;) is a 501(c)(3)
          nonprofit organization based in Detroit, Michigan. We respect your privacy, and we know that
          reaching out about mental health takes trust. This policy explains what information we collect
          through asafespaceformen.org, how we use it, and the choices you have.
        </p>

        <div className="bg-red-50 border border-red-200 rounded-lg p-6 mb-10">
          <p className="text-gray-900 font-semibold mb-2">Our forms are not monitored for emergencies.</p>
          <p className="text-gray-700">
            If you are in crisis, call or text{' '}
            <a href="tel:988" className="text-red-700 font-semibold hover:underline">988</a>{' '}
            (Suicide &amp; Crisis Lifeline), text HOME to{' '}
            <a href="sms:741741&body=HOME" className="text-red-700 font-semibold hover:underline">741741</a>,
            or call{' '}
            <a href="tel:911" className="text-red-700 font-semibold hover:underline">911</a>.
            Please do not share medical or mental health details through our website forms.
          </p>
        </div>

        <h2 className="text-2xl font-bold text-gray-900 mt-10 mb-4">
          Information You Give Us
        </h2>
        <ul className="list-disc list-inside text-gray-700 space-y-2 mb-8">
          <li>
            <strong>Joining our community:</strong> your name, email, phone number (optional), city and state,
            preferred contact method, how you heard about us, volunteer interests, availability, and anything
            you choose to share about your experience or motivation.
          </li>
          <li>
            <strong>Registering for an event:</strong> your name, email, phone number (optional), whether it is
            your first time attending, how you heard about us, and any questions or comments.
          </li>
          <li>
            <strong>Donating:</strong> donations are processed by Stripe. We receive your name, email address,
            donation amount, and frequency. We never see or store your full card or bank details.
          </li>
          <li>
            <strong>Emailing us:</strong> your email address and whatever you include in your message.
          </li>
        </ul>

        <h2 className="text-2xl font-bold text-gray-900 mt-10 mb-4">
          Information Collected Automatically
        </h2>
        <p className="text-gray-700 leading-relaxed mb-8">
          Like most websites, our hosting provider (Netlify) automatically records basic technical
          information such as your IP address, browser type, and the pages you visit, for security and
          reliability. We do not currently use advertising cookies or analytics tracking on this website.
          Stripe may set cookies on its checkout pages to process payments and prevent fraud. If we add
          analytics tools in the future, we will update this policy before doing so.
        </p>

        <h2 className="text-2xl font-bold text-gray-900 mt-10 mb-4">
          How We Use Your Information
        </h2>
        <ul className="list-disc list-inside text-gray-700 space-y-2 mb-8">
          <li>To respond to you and welcome you into our community</li>
          <li>To plan events and follow up with attendees</li>
          <li>
            To send email updates about support groups, events, workshops, and volunteer opportunities,
            if you agreed to be contacted
          </li>
          <li>To process donations and send tax-deductible receipts</li>
          <li>To keep our website secure and meet our legal and nonprofit reporting obligations</li>
        </ul>

        <h2 className="text-2xl font-bold text-gray-900 mt-10 mb-4">
          Email Updates and Unsubscribing
        </h2>
        <p className="text-gray-700 leading-relaxed mb-8">
          When you join our community and agree to be contacted, we may add you to our email list.
          You can unsubscribe at any time using the link in any email, or by emailing us and asking to
          be removed.
        </p>

        <h2 className="text-2xl font-bold text-gray-900 mt-10 mb-4">
          How We Share Information
        </h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          We do not sell, rent, or trade your personal information. We share it only:
        </p>
        <ul className="list-disc list-inside text-gray-700 space-y-2 mb-8">
          <li>
            With service providers who help us run our website and programs, such as Netlify (website
            hosting and form submissions), Stripe (payment processing), and our email provider. They may
            use your information only to provide services to us.
          </li>
          <li>When required by law, subpoena, or other legal process</li>
          <li>When we believe in good faith that sharing is necessary to protect someone&apos;s life or safety</li>
        </ul>

        <h2 className="text-2xl font-bold text-gray-900 mt-10 mb-4">
          How Long We Keep Information
        </h2>
        <p className="text-gray-700 leading-relaxed mb-8">
          We keep community and event information for as long as it helps us serve you, or until you ask
          us to delete it. We keep donation records for as long as required for tax and nonprofit
          reporting purposes.
        </p>

        <h2 className="text-2xl font-bold text-gray-900 mt-10 mb-4">
          Security
        </h2>
        <p className="text-gray-700 leading-relaxed mb-8">
          Our website uses encrypted (HTTPS) connections, and we limit access to your information to
          people who need it to run our programs. No method of transmission or storage is completely
          secure, so we cannot guarantee absolute security.
        </p>

        <h2 className="text-2xl font-bold text-gray-900 mt-10 mb-4">
          Your Choices
        </h2>
        <p className="text-gray-700 leading-relaxed mb-8">
          You can ask us to show you, correct, or delete the personal information we hold about you by
          emailing us at the address below. We will respond within 30 days.
        </p>

        <h2 className="text-2xl font-bold text-gray-900 mt-10 mb-4">
          Children
        </h2>
        <p className="text-gray-700 leading-relaxed mb-8">
          Our website and programs are intended for adults. We do not knowingly collect personal
          information from children under 13. If you believe a child has given us information, contact
          us and we will delete it.
        </p>

        <h2 className="text-2xl font-bold text-gray-900 mt-10 mb-4">
          Links to Other Websites
        </h2>
        <p className="text-gray-700 leading-relaxed mb-8">
          Our website links to partner organizations, mental health providers, and other resources.
          Their privacy practices are their own, and we encourage you to review their policies.
        </p>

        <h2 className="text-2xl font-bold text-gray-900 mt-10 mb-4">
          Changes to This Policy
        </h2>
        <p className="text-gray-700 leading-relaxed mb-8">
          We may update this policy from time to time. When we do, we will change the &ldquo;Last
          Updated&rdquo; date at the top of this page.
        </p>

        <h2 className="text-2xl font-bold text-gray-900 mt-10 mb-4">
          Contact Us
        </h2>
        <div className="bg-gray-100 border border-gray-300 rounded-lg p-6 mb-8">
          <p className="font-semibold text-gray-900 mb-1">A Safe Space For Men</p>
          <p className="text-gray-700 mb-3">Detroit, Michigan</p>
          <a
            href={`mailto:${CONTACT_EMAIL}`}
            className="inline-flex items-center text-emerald-600 hover:text-emerald-700 font-semibold"
          >
            <Mail className="w-4 h-4 mr-2" />
            {CONTACT_EMAIL}
          </a>
        </div>

        <div className="mt-12">
          <Link
            href="/"
            className="inline-flex items-center text-emerald-600 hover:text-emerald-700 font-semibold"
          >
            ← Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
};

export default PrivacyPolicyPage;
