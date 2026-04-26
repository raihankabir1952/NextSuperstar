import Link from "next/link";
import StarIcon from "@/components/ui/StarIcon";

const quickLinks = [
  { label: "Contestants", href: "/contestants" },
  { label: "How to Apply", href: "/apply" },
  { label: "News", href: "/news" },
];

const supportLinks = [
  { label: "Contact Us", href: "/contact" },
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Terms of Service", href: "/terms" },
];

// Inline SVG social icons (Facebook, Twitter/X, Instagram)
function FacebookIcon({ size = 24 }: { size?: number }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M9.101 23.691v-7.98H6.627v-3.667h2.474v-1.58c0-4.085 1.848-5.978 5.858-5.978.401 0 .955.042 1.468.103a8.68 8.68 0 0 1 1.141.195v3.325a8.623 8.623 0 0 0-.653-.036 26.805 26.805 0 0 0-.733-.009c-.707 0-1.259.096-1.675.309a1.686 1.686 0 0 0-.679.622c-.258.42-.374.995-.374 1.752v1.297h3.919l-.386 2.103-.287 1.564h-3.246v8.245C19.396 23.238 24 18.179 24 12.044c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.628 3.874 10.35 9.101 11.647Z" />
    </svg>
  );
}

function TwitterIcon({ size = 24 }: { size?: number }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

function InstagramIcon({ size = 24 }: { size?: number }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

const socialLinks = [
  { label: "Facebook", href: "#", icon: FacebookIcon },
  { label: "Twitter", href: "#", icon: TwitterIcon },
  { label: "Instagram", href: "#", icon: InstagramIcon },
];

export default function Footer() {
  return (
    <footer className="w-full bg-white">
      <div className="flex flex-col gap-[50px] px-6 pb-[30px] pt-10">
        {/* Logo + tagline + socials */}
        <div className="flex flex-col items-center gap-4">
          <Link href="/" className="flex items-center gap-2">
            <StarIcon size={24} />
            <span className="text-[20px] font-normal text-black">
              Next Superstar
            </span>
          </Link>

          <p className="text-center text-[14px] font-normal text-[#666]">
            Where talent meets opportunity. Discover your path to stardom with
            guidance from industry leaders.
          </p>

          <div className="flex items-center justify-center gap-5">
            {socialLinks.map((social) => {
              const Icon = social.icon;
              return (
                <Link
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="text-black transition active:opacity-70"
                >
                  <Icon size={22} />
                </Link>
              );
            })}
          </div>
        </div>

        {/* Two columns of links */}
        <div className="flex w-full items-start gap-4">
          <div className="flex flex-1 flex-col gap-3">
            <h4 className="text-[14px] font-semibold leading-5 text-[#af8f5b]">
              Quick Links
            </h4>
            <ul className="flex flex-col gap-2">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-[14px] font-normal leading-5 text-[#666]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-1 flex-col gap-3">
            <h4 className="text-[14px] font-semibold leading-5 text-[#af8f5b]">
              Support
            </h4>
            <ul className="flex flex-col gap-2">
              {supportLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-[14px] font-normal leading-5 text-[#666]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col gap-3 border-t border-[#af8f5b] pt-[21px]">
          <p className="text-[14px] font-normal leading-5 text-[#666]">
            © 2026 Next Superstar. ATN Bangla. All rights reserved.
          </p>
          <p className="flex items-center gap-1 text-[14px] font-normal leading-4 text-[#666]">
            Made by <span className="text-[#af8f5b]">ApplyingNext</span>
          </p>
        </div>
      </div>
    </footer>
  );
}