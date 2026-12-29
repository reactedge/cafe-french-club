export default function Privacy() {
    return (
        <article
            className="section-container section-spacing space-y-8"
            aria-labelledby="privacy-title"
        >
            <header>
                <h1 id="privacy-title" className="section-title">
                    Privacy Policy
                </h1>
                <p>Café French Club</p>
            </header>

            <section aria-labelledby="privacy-identity">
                <h2 id="privacy-identity">1. Who we are</h2>
                <p>
                    Café French Club provides French conversational
                    lessons, including individual tuition and small
                    group sessions.
                </p>
                <p>
                    We respect your privacy and are committed to
                    protecting your personal information.
                </p>
            </section>

            <section aria-labelledby="privacy-collection">
                <h2 id="privacy-collection">
                    2. Information we collect
                </h2>
                <p>Depending on how you interact with us, we may collect:</p>

                <ul className="list-disc pl-6">
                    <li>Your name and contact details.</li>
                    <li>Information provided when enquiring about lessons.</li>
                    <li>Information relating to lesson bookings.</li>
                    <li>Technical information associated with website access.</li>
                    <li>Website usage information, with your consent.</li>
                </ul>
            </section>

            <section aria-labelledby="privacy-purpose">
                <h2 id="privacy-purpose">
                    3. How we use your information
                </h2>

                <ul className="list-disc pl-6">
                    <li>Respond to enquiries.</li>
                    <li>Arrange and deliver French lessons.</li>
                    <li>Communicate about bookings.</li>
                    <li>Maintain website security and operation.</li>
                    <li>Understand and improve our website.</li>
                </ul>
            </section>

            <section aria-labelledby="privacy-legal-basis">
                <h2 id="privacy-legal-basis">
                    4. Legal basis for processing
                </h2>
                <p>
                    We process personal information under the UK General
                    Data Protection Regulation (UK GDPR), relying on
                    contractual necessity, legitimate interests, legal
                    obligations or consent, depending on the purpose.
                </p>
                <p>
                    Optional website analytics are based on your consent.
                </p>
            </section>

            <section aria-labelledby="privacy-cookies">
                <h2 id="privacy-cookies">
                    5. Cookies and analytics
                </h2>
                <p>
                    We use Google Tag Manager to enable Google Analytics
                    when you accept optional analytics cookies.
                </p>
                <p>
                    Analytics help us understand how visitors interact
                    with our website.
                </p>
                <p>
                    To change your choice, select Cookie settings at the
                    bottom of any page. Select Reject analytics to
                    withdraw consent.
                </p>
            </section>

            <section aria-labelledby="privacy-sharing">
                <h2 id="privacy-sharing">
                    6. Sharing your information
                </h2>
                <p>We do not sell your personal information.</p>
                <p>
                    If you accept analytics before opening Intent Listener, we use a random game ID to connect steps such as starting,
                    changing stories and finishing with evaluation results. These records exclude the story, your answer
                    and the feedback text. We do not save the game ID in cookies or browser storage.
                </p>
                <p>
                    When you submit an Intent Listener answer, we send the story, your selected level and your answer
                    to OpenAI for feedback. Please leave personal details out of your answer.
                </p>
                <p>
                    We may share information with service providers
                    supporting website hosting, communications and
                    analytics, where necessary.
                </p>
            </section>

            <section aria-labelledby="privacy-retention">
                <h2 id="privacy-retention">7. Data retention</h2>
                <p>
                    We retain personal information only for as long as
                    necessary to fulfil the purposes for which it was
                    collected, including applicable legal and
                    accounting obligations.
                </p>
            </section>

            <section aria-labelledby="privacy-rights">
                <h2 id="privacy-rights">8. Your rights</h2>

                <p>Under UK data protection law, you may have the right to:</p>

                <ul className="list-disc pl-6">
                    <li>Access your personal information.</li>
                    <li>Correct inaccurate information.</li>
                    <li>Request deletion of your information.</li>
                    <li>Restrict or object to processing.</li>
                    <li>Request data portability.</li>
                    <li>Withdraw consent.</li>
                </ul>

                <p>
                    You also have the right to complain to the{" "}
                    <a
                        href="https://ico.org.uk"
                        className="underline text-primary"
                    >
                        Information Commissioner&apos;s Office (ICO)
                    </a>.
                </p>
            </section>

            <section aria-labelledby="privacy-contact">
                <h2 id="privacy-contact">9. Contact us</h2>
                <p>
                    For questions about this privacy policy or your
                    personal information, please use our{" "}
                    <a href="/contact" className="underline text-primary">
                        contact page
                    </a>.
                </p>
            </section>
        </article>
    );
}