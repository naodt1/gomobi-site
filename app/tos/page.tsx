import type { Metadata } from "next";
import { site } from "@/lib/site";
import { Legal } from "@/components/legal";

export const metadata: Metadata = { title: "Terms of Service" };

export default function TermsOfService() {
  return (
    <Legal title="Terms of Service" updated="27 December 2026">
      <p>
        Welcome to GoMobi Studio. These Terms of Service (&quot;Terms&quot;) cover this website and the games we publish.
        By using them, you agree to these Terms.
      </p>

      <h2>1. Our Games</h2>
      <p>
        Our games are free to download and play for personal use. You are welcome to stream them, record them and share
        your videos. Some music in our games may be claimed by automated systems on video platforms.
      </p>

      <h2>2. What You May Not Do</h2>
      <ul>
        <li>Sell our games, or copies of them</li>
        <li>Upload them elsewhere as your own work</li>
        <li>Extract and reuse the art, sound or music, which belongs to its respective creators</li>
      </ul>

      <h2>3. Downloads</h2>
      <p>Downloads are provided through itch.io, and their terms apply to your use of that service.</p>

      <h2>4. Intellectual Property</h2>
      <p>
        GoMobi Studio owns its games, name and logo. Third-party assets remain the property of their creators and are
        used under the licences listed in the credits file inside each download.
      </p>

      <h2>5. Limitation of Liability</h2>
      <p>
        Our games and this website are provided as they are, without warranties of any kind. To the extent the law
        allows, we are not liable for damages that result from using them.
      </p>

      <h2>6. Changes to Terms</h2>
      <p>
        We may update these Terms from time to time. Continued use of our website or games after changes means that you
        accept the new Terms.
      </p>

      <h2>Contact Us</h2>
      <p>
        For questions about these Terms, please email us at <a href={`mailto:${site.email}`}>{site.email}</a>.
      </p>
    </Legal>
  );
}
