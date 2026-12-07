import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { Mail } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Terms of Service',
  description: 'The terms that apply when you use the A Safe Space For Men website, attend our programs, or make a donation.',
  robots: {
    index: true,
    follow: true,
  },
};

const CONTACT_EMAIL = 'william@asafespaceformen.org';

const TermsOfServicePage = () => {
  return (
    <div className="min-h-screen bg-white pt-16">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16">

        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          Terms of Service
        </h1>
        <p className="text-sm text-gray-500 mb-10">
          Last Updated: December 2026
        </p>

        <p className="text-lg text-gray-700 leading-relaxed mb-8">
          These terms apply to your use of asafespaceformen.org and to programs offered by A Safe Space
          For Men (&ldquo;we,&rdquo; &ldquo;us,&rdquo; or &ldquo;our&rdquo;), a 501(c)(3) nonprofit
          organization based in Detroit, Michigan. By using this website, you agree to these terms. Our{' '}
          <Link href="/privacy" className="text-emerald-600 hover:underline">Privacy Policy</Link>{' '}
          explains how we handle your information.
        </p>

        <h2 className="text-2xl font-bold text-gray-900 mt-10 mb-4">
          Not Medical Advice or a Crisis Service
        </h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          A Safe Space For Men provides peer support, community connection, and educational resources.
          We are not a healthcare provider, and nothing on this website or in our programs is medical,
          psychological, or clinical advice, diagnosis, or treatment. Always seek the advice of a
          qualified health professional about any mental or physical health condition.
        </p>
        <div className="bg-red-50 border border-red-200 rounded-lg p-6 mb-8">
          <p className="text-gray-900 font-semibold mb-2">If you are in crisis, get help now.</p>
          <p className="text-gray-700">
            Call or text{' '}
            <a href="tel:988" className="text-red-700 font-semibold hover:underline">988</a>{' '}
            (Suicide &amp; Crisis Lifeline), text HOME to{' '}
            <a href="sms:741741&body=HOME" className="text-red-700 font-semibold hover:underline">741741</a>,
            or call{' '}
            <a href="tel:911" className="text-red-700 font-semibold hover:underline">911</a>.
            Our website, forms, and email are not monitored around the clock.
          </p>
        </div>

        <h2 className="text-2xl font-bold text-gray-900 mt-10 mb-4">
          Support Groups and Events
        </h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Our support groups and events are open spaces built on trust. When you participate, you agree to:
        </p>
        <ul className="list-disc list-inside text-gray-700 space-y-2 mb-4">
          <li>Treat other participants with respect, in line with our{' '}
            <Link href="/nondiscrimination" className="text-emerald-600 hover:underline">Nondiscrimination Policy</Link>
          </li>
          <li>Keep what other participants share in the group confidential</li>
          <li>Not record sessions without the consent of everyone present</li>
        </ul>
        <p className="text-gray-700 leading-relaxed mb-8">
          Facilitators are peers or invited professionals, and group conversations are not therapy.
          We may ask anyone whose behavior puts the safety or comfort of others at risk to leave.
          Event details can change, and we will do our best to notify registered attendees.
        </p>

        <h2 className="text-2xl font-bold text-gray-900 mt-10 mb-4">
          Third-Party Resources and Links
        </h2>
        <p className="text-gray-700 leading-relaxed mb-8">
          We list therapists, treatment centers, partner organizations, and other resources as a
          convenience. We do not control these providers and do not guarantee their services,
          availability, or costs. Including a resource is not an endorsement or a referral for treatment.
        </p>

        <h2 className="text-2xl font-bold text-gray-900 mt-10 mb-4">
          Donations
        </h2>
        <p className="text-gray-700 leading-relaxed mb-8">
          Donations are processed securely by Stripe and are tax-deductible to the extent allowed by law.
          Monthly donations renew automatically until you cancel; to cancel or change a recurring
          donation, email us. If you believe a donation was made in error, contact us and we will work
          with you to resolve it. Donations are used to support our mission and programs at the
          organization&apos;s discretion.
        </p>

        <h2 className="text-2xl font-bold text-gray-900 mt-10 mb-4">
          Using This Website
        </h2>
        <p className="text-gray-700 leading-relaxed mb-8">
          You agree not to misuse this website, including by submitting false or harmful information
          through our forms, attempting to interfere with the site&apos;s operation, or using it for
          any unlawful purpose. The text, images, logos, and other content on this website belong to
          A Safe Space For Men or are used with permission, and may not be copied for commercial use
          without our written consent.
        </p>

        <h2 className="text-2xl font-bold text-gray-900 mt-10 mb-4">
          Disclaimers and Limitation of Liability
        </h2>
        <p className="text-gray-700 leading-relaxed mb-8">
          This website and its content are provided &ldquo;as is,&rdquo; without warranties of any kind.
          To the fullest extent permitted by law, A Safe Space For Men, its board, volunteers, and
          partners are not liable for any damages arising from your use of this website, your reliance
          on its content, or your use of any third-party resource listed on it.
        </p>

        <h2 className="text-2xl font-bold text-gray-900 mt-10 mb-4">
          Governing Law
        </h2>
        <p className="text-gray-700 leading-relaxed mb-8">
          These terms are governed by the laws of the State of Michigan, without regard to its
          conflict-of-law rules.
        </p>

        <h2 className="text-2xl font-bold text-gray-900 mt-10 mb-4">
          Changes to These Terms
        </h2>
        <p className="text-gray-700 leading-relaxed mb-8">
          We may update these terms from time to time. When we do, we will change the &ldquo;Last
          Updated&rdquo; date at the top of this page. Continuing to use the website after an update
          means you accept the revised terms.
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

export default TermsOfServicePage;
