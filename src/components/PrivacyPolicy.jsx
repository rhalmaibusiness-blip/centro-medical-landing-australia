import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ShieldCheck } from 'lucide-react';

const PrivacyPolicy = () => {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    return (
        <div style={{ backgroundColor: 'var(--bg-alt)', minHeight: '100vh', paddingTop: '120px', paddingBottom: '80px' }}>
            <div className="container">
                <Link
                    to="/"
                    className="btn btn-outline"
                    style={{
                        marginBottom: '2rem',
                        padding: '0.5rem 1rem',
                        fontSize: '0.9rem',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '0.5rem'
                    }}
                >
                    <ArrowLeft size={18} /> Back to Home
                </Link>

                <div style={{
                    backgroundColor: 'white',
                    padding: '3rem',
                    borderRadius: '20px',
                    boxShadow: '0 10px 30px rgba(0,0,0,0.05)',
                    maxWidth: '900px',
                    margin: '0 auto'
                }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
                        <ShieldCheck size={40} color="var(--secondary)" />
                        <h1 style={{ marginBottom: 0, fontSize: '2.5rem' }} className="gradient-text">Privacy Policy</h1>
                    </div>
                    <p style={{ color: 'var(--text-dim)', marginBottom: '2rem', fontWeight: 500 }}>
                        Centro-Medical Australia Pty Ltd (ABN 23 690 098 410) | Updated 14 December 2026
                    </p>

                    <div className="policy-content" style={{ color: 'var(--gray-800)', lineHeight: '1.8' }}>
                        <section style={{ marginBottom: '2rem', padding: 0 }}>
                            <h3 style={{ marginBottom: '1rem' }}>1. Introduction</h3>
                            <p>
                                Centro-Medical Australia Pty Ltd (“we”, “us”, or “our”) is committed to protecting your privacy. This policy explains how we handle personal information in connection with www.centro-medical.com.au and related enquiries, in accordance with the <em>Privacy Act 1988 (Cth)</em> and the Australian Privacy Principles.
                            </p>
                        </section>

                        <section style={{ marginBottom: '2rem', padding: 0 }}>
                            <h3 style={{ marginBottom: '1rem' }}>2. Information We Collect</h3>
                            <p>When you use our enquiry form, you provide the following information.</p>
                            <ul style={{ paddingLeft: '1.5rem', listStyle: 'disc', display: 'grid', gap: '0.5rem', marginTop: '0.5rem' }}>
                                <li><strong>Identity Data:</strong> Full name.</li>
                                <li><strong>Contact details:</strong> Email address. If you contact us directly or arrange a call, you may also provide a phone number.</li>
                                <li><strong>Enquiry Data:</strong> Information regarding the nature of your interest (e.g., individual, corporate, or partner enquiry).</li>
                                <li><strong>Message Content:</strong> Any additional information you provide in the message field.</li>
                            </ul>
                            <p style={{ marginTop: '1rem' }}>The form is for general enquiries. Please keep medical records and other sensitive health information out of your message. If we need information to respond to you, we will discuss an appropriate way to provide it.</p>
                        </section>

                        <section style={{ marginBottom: '2rem', padding: 0 }}>
                            <h3 style={{ marginBottom: '1rem' }}>3. How We Use Your Information</h3>
                            <p>We use the collected information for the following purposes:</p>
                            <ul style={{ paddingLeft: '1.5rem', listStyle: 'disc', display: 'grid', gap: '0.5rem', marginTop: '0.5rem' }}>
                                <li>To respond to your enquiries submitted via our website.</li>
                                <li>To coordinate discovery calls and assess service suitability.</li>
                                <li>To provide program management and healthcare coordination services.</li>
                                <li>To comply with legal and regulatory obligations.</li>
                            </ul>
                            <p style={{ marginTop: '1rem' }}>Our team handles website enquiries. The form sends your message by email and does not determine your eligibility for services or make a clinical decision.</p>
                        </section>

                        <section style={{ marginBottom: '2rem', padding: 0 }}>
                            <h3 style={{ marginBottom: '1rem' }}>4. Data Security</h3>
                            <p>
                                We take reasonable steps to protect your personal information from unauthorized access, loss, or misuse. Vercel hosts the website, and Resend delivers your form submission to our enquiry inbox. We keep information for as long as needed for the purposes described in this policy and for applicable legal or recordkeeping obligations.
                            </p>
                        </section>

                        <section style={{ marginBottom: '2rem', padding: 0 }}>
                            <h3 style={{ marginBottom: '1rem' }}>5. Disclosure of Information</h3>
                            <p>We may disclose your information to the following recipients as needed.</p>
                            <ul style={{ paddingLeft: '1.5rem', listStyle: 'disc', display: 'grid', gap: '0.5rem', marginTop: '0.5rem' }}>
                                <li>Relevant healthcare practitioners where you consent or another legal basis permits disclosure.</li>
                                <li>Service providers who assist in our business operations (e.g., IT hosting and email services).</li>
                                <li>Government or law enforcement bodies where required by law.</li>
                            </ul>
                            <p style={{ marginTop: '1rem' }}>Vercel and Resend may process information in the United States. You can learn more from the <a href="https://vercel.com/legal/dpa">Vercel data processing terms</a> and the <a href="https://resend.com/legal/subprocessors">Resend subprocessor list</a>.</p>
                        </section>

                        <section style={{ marginBottom: '2rem', padding: 0 }}>
                            <h3 style={{ marginBottom: '1rem' }}>6. Cookies and External Content</h3>
                            <p>
                                This website does not set analytics or advertising cookies. Vercel receives technical request information such as your IP address and browser details to deliver the site. Your browser also connects to Google Fonts and, on some blog pages, Unsplash to load fonts and images. Those requests disclose technical connection information to the respective provider.
                            </p>
                        </section>

                        <section style={{ marginBottom: '2rem', padding: 0 }}>
                            <h3 style={{ marginBottom: '1rem' }}>7. Access, Correction and Complaints</h3>
                            <p>Under the Privacy Act, you have the right to:</p>
                            <ul style={{ paddingLeft: '1.5rem', listStyle: 'disc', display: 'grid', gap: '0.5rem', marginTop: '0.5rem' }}>
                                <li>Access the personal information we hold about you.</li>
                                <li>Request correction of inaccurate or incomplete data.</li>
                                <li>Raise a privacy concern or make a complaint about how we handled your personal information.</li>
                            </ul>
                            <p style={{ marginTop: '1rem' }}>Use the contact details below to make a request or lodge a complaint. We will review the matter and respond. If you are dissatisfied with our response, you can contact the <a href="https://www.oaic.gov.au/privacy/privacy-complaints">Office of the Australian Information Commissioner</a>.</p>
                        </section>

                        <section style={{ marginBottom: '2rem', padding: 0 }}>
                            <h3 style={{ marginBottom: '1rem' }}>8. Changes to this Policy</h3>
                            <p>We may update this Privacy Policy from time to time to reflect changes in our practices or for legal reasons. The "Last updated" date at the top will reflect the most recent version.</p>
                        </section>

                        <section style={{ marginTop: '3rem', padding: '2rem', backgroundColor: 'var(--bg-alt)', borderRadius: '12px', border: '1px solid var(--gray-200)' }}>
                            <h3 style={{ marginBottom: '1.5rem' }}>9. Contact Us</h3>
                            <p>If you have any questions about this Privacy Policy or how we handle your data, please contact us at:</p>
                            <p style={{ marginTop: '1rem', marginBottom: '0.5rem' }}><strong>Centro-Medical Australia Pty Ltd</strong></p>
                            <p style={{ marginBottom: '0.5rem' }}>📧 <a href="mailto:info@centro-medical.com.au" style={{ color: 'var(--secondary)', fontWeight: 600 }}>info@centro-medical.com.au</a></p>
                            <p>📞 <a href="tel:0409351223" style={{ color: 'var(--secondary)', fontWeight: 600 }}>0409 351 223</a></p>
                        </section>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PrivacyPolicy;
