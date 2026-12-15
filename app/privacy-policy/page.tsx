import type { Metadata } from "next";
import Link from "next/link";
import LegalPage, { type LegalSection } from "@/component/legal/LegalPage";
import { siteConfig } from "@/lib/site";

const UPDATED = "15 December 2026";

const { address } = siteConfig;
const postalAddress = `${address.street}, ${address.area}, ${address.locality}, ${address.city} ${address.postalCode}, ${address.country}`;

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `How ${siteConfig.name} collects, uses and protects the information you share with us through this website.`,
  alternates: {
    canonical: "/privacy-policy",
  },
};

const email = (
  <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
);

const sections: LegalSection[] = [
  {
    id: "who-we-are",
    title: "Who we are",
    content: (
      <>
        <p>
          {siteConfig.name} is a software, design, marketing and product sourcing company based in{" "}
          {siteConfig.location}. In this policy, &ldquo;we&rdquo;, &ldquo;us&rdquo; and
          &ldquo;our&rdquo; mean {siteConfig.name}.
        </p>
        <p>
          Our office: {postalAddress}. You can reach us at {email} or {siteConfig.phoneDisplay}.
        </p>
      </>
    ),
  },
  {
    id: "information-we-collect",
    title: "Information we collect",
    content: (
      <>
        <p>We only collect the information you choose to share with us:</p>
        <ul>
          <li>
            <strong>Contact form:</strong> your name, email address, phone number, project name,
            project type and message.
          </li>
          <li>
            <strong>Newsletter:</strong> your email address.
          </li>
          <li>
            <strong>Direct contact:</strong> anything you send us by email, phone, WhatsApp or
            social media.
          </li>
        </ul>
        <p>
          Like most websites, our hosting servers keep basic technical logs, such as your IP
          address, browser type and the pages you request, to keep the site secure and working.
        </p>
        <p>
          This website does not use advertising cookies or third-party analytics to track you.
        </p>
      </>
    ),
  },
  {
    id: "how-we-use-it",
    title: "How we use your information",
    content: (
      <ul>
        <li>To reply to your questions and send you proposals or quotes you ask for.</li>
        <li>To plan, deliver and support the services you hire us for.</li>
        <li>To send our newsletter, if you subscribed to it.</li>
        <li>To keep this website secure and to fix problems.</li>
        <li>To meet our legal and accounting obligations.</li>
      </ul>
    ),
  },
  {
    id: "sharing",
    title: "How we share it",
    content: (
      <>
        <p>
          <strong>We never sell your personal information.</strong> We only share it with:
        </p>
        <ul>
          <li>
            Service providers who help us run this website and our business, such as hosting and
            email providers. They may only use it to provide their service to us.
          </li>
          <li>Authorities, when the law requires us to.</li>
          <li>
            A buyer or successor, if our business is ever merged or sold, under the same
            protections described here.
          </li>
        </ul>
      </>
    ),
  },
  {
    id: "third-party-links",
    title: "Third-party links",
    content: (
      <>
        <p>
          Our website links to other services, including Google Maps, Facebook, Instagram, LinkedIn
          and WhatsApp. When you open them, their own privacy policies apply. We are not responsible
          for how they handle your information.
        </p>
        <p>
          Our contact page also shows an embedded Google Map of our office. The map is loaded from
          Google, so Google may receive your IP address and set its own cookies, under Google&apos;s
          privacy policy.
        </p>
      </>
    ),
  },
  {
    id: "retention",
    title: "How long we keep it",
    content: (
      <p>
        We keep your information only as long as we need it for the purposes above: for example,
        for the length of a project and any support period, or until you unsubscribe from the
        newsletter. After that we delete it, unless the law requires us to keep it longer.
      </p>
    ),
  },
  {
    id: "security",
    title: "How we protect it",
    content: (
      <p>
        We use reasonable technical and organisational measures to protect your information,
        including encrypted connections (HTTPS) and limited access within our team. No method of
        sending or storing data online is completely secure, but we work to keep your information
        safe.
      </p>
    ),
  },
  {
    id: "your-rights",
    title: "Your rights",
    content: (
      <>
        <p>You can ask us at any time to:</p>
        <ul>
          <li>tell you what information we hold about you;</li>
          <li>correct information that is wrong;</li>
          <li>delete your information;</li>
          <li>stop sending you the newsletter.</li>
        </ul>
        <p>Email {email} and we&apos;ll respond as soon as we can.</p>
      </>
    ),
  },
  {
    id: "international",
    title: "International clients",
    content: (
      <p>
        We are based in Bangladesh and work with clients around the world. If you contact us from
        another country, your information will be processed in Bangladesh and by the service
        providers we use, which may be located in other countries.
      </p>
    ),
  },
  {
    id: "children",
    title: "Children",
    content: (
      <p>
        Our website and services are meant for businesses and adults. We do not knowingly collect
        information from children under 13. If you believe a child has sent us their information,
        please contact us and we will delete it.
      </p>
    ),
  },
  {
    id: "changes",
    title: "Changes to this policy",
    content: (
      <p>
        We may update this policy from time to time. When we do, we&apos;ll change the &ldquo;Last
        updated&rdquo; date at the top of this page. Please also read our{" "}
        <Link href="/terms-and-conditions">Terms &amp; Conditions</Link>.
      </p>
    ),
  },
  {
    id: "contact",
    title: "Contact us",
    content: (
      <p>
        For any question about this policy or your information, email {email}, call{" "}
        {siteConfig.phoneDisplay}, or write to us at {postalAddress}.
      </p>
    ),
  },
];

const page = () => {
  return (
    <LegalPage
      title="Privacy Policy"
      updated={UPDATED}
      intro={
        <p>
          Your privacy matters to us. This policy explains what information {siteConfig.name}{" "}
          collects through this website, how we use it, and the choices you have.
        </p>
      }
      sections={sections}
    />
  );
};

export default page;
