import type { Metadata } from "next";
import Link from "next/link";
import LegalPage, { type LegalSection } from "@/component/legal/LegalPage";
import { siteConfig } from "@/lib/site";

const UPDATED = "15 December 2026";

const { address } = siteConfig;
const postalAddress = `${address.street}, ${address.area}, ${address.locality}, ${address.city} ${address.postalCode}, ${address.country}`;

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: `The terms that apply when you use the ${siteConfig.name} website and contact us about our services.`,
  alternates: {
    canonical: "/terms-and-conditions",
  },
};

const email = (
  <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
);

const sections: LegalSection[] = [
  {
    id: "acceptance",
    title: "Accepting these terms",
    content: (
      <p>
        These terms apply to your use of this website, operated by {siteConfig.name}. By using the
        website, you agree to them. If you don&apos;t agree, please don&apos;t use the website.
      </p>
    ),
  },
  {
    id: "using-the-website",
    title: "Using the website",
    content: (
      <>
        <p>You may use this website for lawful purposes only. You agree not to:</p>
        <ul>
          <li>try to break, overload or gain unauthorised access to the website or its systems;</li>
          <li>send spam, malware or false information through our forms;</li>
          <li>copy or reuse our content for commercial purposes without our permission.</li>
        </ul>
      </>
    ),
  },
  {
    id: "website-information",
    title: "Information on the website",
    content: (
      <p>
        We work to keep the information on this website accurate and up to date, but it is
        provided for general information only. Descriptions of our services, products, prices and
        timelines are not an offer or a contract. We may change or remove content at any time.
      </p>
    ),
  },
  {
    id: "our-services",
    title: "Our services",
    content: (
      <p>
        Any project we take on is covered by a separate written proposal or agreement that sets
        out the scope, price, timeline, payment terms and ownership of the work. If that agreement
        and these terms differ, the agreement applies.
      </p>
    ),
  },
  {
    id: "our-products",
    title: "Our products",
    content: (
      <p>
        {siteConfig.name} also builds and runs its own products. Each product may have its own
        terms of use and privacy policy, which apply when you use that product.
      </p>
    ),
  },
  {
    id: "intellectual-property",
    title: "Intellectual property",
    content: (
      <p>
        The content of this website, including text, design, graphics, logos and code, belongs to{" "}
        {siteConfig.name} or is used with permission, and is protected by copyright and trademark
        laws. Ownership of work we create for clients is set out in each client agreement.
      </p>
    ),
  },
  {
    id: "your-submissions",
    title: "What you send us",
    content: (
      <p>
        When you send us information through our forms or by email, you confirm that it is
        accurate and that you have the right to share it. You allow us to use it to reply to you,
        as described in our <Link href="/privacy-policy">Privacy Policy</Link>. Please don&apos;t
        send confidential information until we have agreed how it will be protected.
      </p>
    ),
  },
  {
    id: "third-party-links",
    title: "Third-party links",
    content: (
      <p>
        This website links to services we don&apos;t control, such as Google Maps and social
        media. We are not responsible for their content, terms or privacy practices.
      </p>
    ),
  },
  {
    id: "disclaimer",
    title: "No warranty",
    content: (
      <p>
        This website is provided &ldquo;as is&rdquo; and &ldquo;as available&rdquo;. We don&apos;t
        promise that it will always be available, error-free or free of harmful components, and we
        make no other warranties about it to the extent the law allows.
      </p>
    ),
  },
  {
    id: "liability",
    title: "Limitation of liability",
    content: (
      <p>
        To the extent the law allows, {siteConfig.name} is not liable for any indirect or
        consequential loss, or for loss of data, profit or business, arising from your use of this
        website. Nothing in these terms limits liability that cannot be limited by law.
      </p>
    ),
  },
  {
    id: "governing-law",
    title: "Governing law",
    content: (
      <p>
        These terms are governed by the laws of Bangladesh. Any dispute about them will be handled
        by the courts of Dhaka, Bangladesh.
      </p>
    ),
  },
  {
    id: "changes",
    title: "Changes to these terms",
    content: (
      <p>
        We may update these terms from time to time. When we do, we&apos;ll change the &ldquo;Last
        updated&rdquo; date at the top of this page. Using the website after a change means you
        accept the updated terms.
      </p>
    ),
  },
  {
    id: "contact",
    title: "Contact us",
    content: (
      <p>
        Questions about these terms? Email {email}, call {siteConfig.phoneDisplay}, or write to us
        at {postalAddress}.
      </p>
    ),
  },
];

const page = () => {
  return (
    <LegalPage
      title="Terms & Conditions"
      updated={UPDATED}
      intro={
        <p>
          Please read these terms carefully. They explain the rules for using the{" "}
          {siteConfig.name} website and how they relate to the services we provide.
        </p>
      }
      sections={sections}
    />
  );
};

export default page;
