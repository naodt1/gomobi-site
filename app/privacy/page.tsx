import type { Metadata } from "next";
import { site } from "@/lib/site";
import { Legal } from "@/components/legal";

export const metadata: Metadata = { title: "Privacy Policy" };

export default function PrivacyPolicy() {
  return (
    <Legal title="Privacy Policy" updated="27 December 2026">
      <p>
        At GoMobi Studio, your privacy is important to us. This Privacy Policy outlines how we collect, use, and protect
        your information when you use this website or contact us.
      </p>

      <h2>1. Information We Collect</h2>
      <p>
        We may collect personal information such as your name, email address, and other contact details when you write to
        us. We also collect anonymous usage statistics about visits to this website through Vercel Web Analytics.
      </p>

      <h2>2. How We Use Your Information</h2>
      <p>We use your information to reply to you, and to maintain and improve our website and games.</p>

      <h2>3. Sharing Your Information</h2>
      <p>
        We do not sell or rent your personal information to any third parties. Information is only shared with service
        providers when necessary to run this website.
      </p>

      <h2>4. Other Services</h2>
      <p>
        Our games are downloaded from itch.io, and trailers are played from YouTube once you press play. Those services
        have their own privacy policies.
      </p>

      <h2>5. Data Security</h2>
      <p>
        We implement security measures to protect your personal information against unauthorized access, alteration,
        disclosure, or destruction.
      </p>

      <h2>6. Your Rights</h2>
      <ul>
        <li>Request access to your personal data</li>
        <li>Request correction of inaccurate information</li>
        <li>Request deletion of your personal data</li>
        <li>Object to processing of your data</li>
      </ul>

      <h2>7. Changes to This Policy</h2>
      <p>
        We may update this Privacy Policy from time to time. Significant changes will be communicated on this website.
      </p>

      <h2>8. Contact Us</h2>
      <p>
        For privacy-related inquiries, please contact us at <a href={`mailto:${site.email}`}>{site.email}</a>.
      </p>
    </Legal>
  );
}
