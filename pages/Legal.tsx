import React from 'react';
import { useParams } from 'react-router-dom';

export const Legal: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();

  const getContent = () => {
    switch(slug) {
        case 'sebi-disclaimer':
            return {
                title: 'SEBI Disclaimer',
                content: (
                    <>
                        <p><strong>Registration No: INA000012345</strong></p>
                        <p>Investment in securities market are subject to market risks. Read all the related documents carefully before investing.</p>
                        <p>Registration granted by SEBI, membership of BASL (in case of IAs) and certification from NISM in no way guarantee performance of the intermediary or provide any assurance of returns to investors.</p>
                        <p>The securities quoted are for illustration only and are not recommendatory.</p>
                        <p>We do not provide any guaranteed profit services. We are not responsible for any losses incurred by acting on our recommendations.</p>
                    </>
                )
            };
        case 'terms':
            return {
                title: 'Terms & Conditions',
                content: (
                    <>
                        <p>1. By subscribing to our services, you agree to receive market updates via SMS/WhatsApp.</p>
                        <p>2. The fees paid for subscription are non-refundable under any circumstances.</p>
                        <p>3. Sharing of our proprietary research calls with non-subscribers is strictly prohibited and will lead to termination of service without refund.</p>
                        <p>4. All legal disputes are subject to Mumbai jurisdiction only.</p>
                    </>
                )
            };
        case 'privacy':
            return {
                title: 'Privacy Policy',
                content: (
                    <>
                        <p>We value your privacy. Your personal information (Name, Phone, Email) collected during registration is strictly used for internal communication and service delivery.</p>
                        <p>We do not sell or trade your data to third-party marketing agencies.</p>
                        <p>We use industry-standard encryption to protect your data.</p>
                    </>
                )
            };
        case 'refund':
             return {
                title: 'Refund Policy',
                content: (
                    <>
                        <p>We have a strict <strong>No Refund Policy</strong>.</p>
                        <p>We advise all clients to go through our free trial, track our performance, and read the terms and conditions before subscribing.</p>
                        <p>Once a service is activated, no cancellations or refunds will be processed.</p>
                    </>
                )
            };
        default:
            return {
                title: 'Page Not Found',
                content: <p>The requested legal document does not exist.</p>
            };
    }
  };

  const { title, content } = getContent();

  return (
    <div className="bg-slate-50 min-h-screen">
       <div className="bg-brand-navy py-12 text-center text-white">
        <h1 className="text-3xl font-bold">{title}</h1>
      </div>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="bg-white p-8 rounded-xl shadow-sm border border-slate-200 prose prose-slate max-w-none">
            {content}
          </div>
      </div>
    </div>
  );
};
