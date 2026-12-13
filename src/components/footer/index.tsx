'use client'

import React from 'react'
import { MANAGE_THIS_SITE_TEXT, manageThisSiteHref } from '@/lib/manage-this-site'
import Link from 'next/link'
import { Mail, Phone, MapPin, ArrowRight, Link2 } from 'lucide-react'

import { FaFacebookF, FaLinkedinIn, FaGithub, FaInstagram } from 'react-icons/fa'
import { FaXTwitter } from 'react-icons/fa6'
import type { IconType } from 'react-icons'
import type { LucideIcon } from 'lucide-react'
import { assetPath } from '@/lib/assetPath'
import { PENDING_TEXT, isPending, siteConfig } from '@/lib/site.config'

// Visible stand-in for a footer-standard field the charity has not supplied
// yet (see PendingField in site.config.ts). Plain text, never a link: a gap
// in the standard should read as a call to action, not as a working control.
function PendingNote() {
  return <span className="block italic text-[15px] text-gray-300">{PENDING_TEXT}</span>
}

// Maps a social link's label (as defined in siteConfig.social) to an icon.
// Unknown labels fall back to a generic link icon (Link2) so a charity
// that adds a new social network — Bluesky, Mastodon, YouTube, etc. — gets a
// sensible placeholder instead of a misleading GitHub mark.
const socialIconByLabel: Record<string, IconType | LucideIcon> = {
  Facebook: FaFacebookF,
  'X (Twitter)': FaXTwitter,
  Twitter: FaXTwitter,
  X: FaXTwitter,
  LinkedIn: FaLinkedinIn,
  GitHub: FaGithub,
  Instagram: FaInstagram,
}

const Footer: React.FC = () => {
  const currentYear = React.useMemo(() => new Date().getFullYear(), [])
  const manageHref = manageThisSiteHref()
  const socialLinks = siteConfig.social.filter((social) => social.href)
  // FFC footer standard, Level 1 vs Level 2: a validated EIN and Candid
  // profile unlock the Endorsements column (GuideStar seal + EIN line) and the
  // 501(c)(3) status clause. An empty value means "none" (and the column is
  // hidden) unless it is listed in siteConfig.pending, in which case the
  // column renders an "awaiting information" placeholder in its slot instead.
  // Never hardcode this content; it must come from siteConfig so an
  // unvalidated fork can never accidentally claim it.
  const hasSeal = Boolean(siteConfig.guidestar.profileUrl.trim())
  const hasDirectLink = Boolean(siteConfig.guidestar.directProfileUrl.trim())
  const hasEin = Boolean(siteConfig.ein.trim())
  const hasValidatedNonprofitStatus = hasEin && hasSeal
  const showEndorsements =
    hasSeal || hasDirectLink || hasEin || isPending('guidestar') || isPending('ein')

  return (
    <footer className="bg-black text-white">
      <div
        className={`max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 ${showEndorsements ? 'lg:grid-cols-3' : 'lg:grid-cols-2'} gap-5 py-12 px-4 md:px-6 lg:px-8`}
      >
        {/* Column 1: Endorsements — a configured EIN / Candid profile, or its placeholder while pending */}
        {showEndorsements && (
          <div className="space-y-6 px-4 sm:px-0">
            <h3 className="text-[28px] text-white">Endorsements</h3>

            <div className="space-y-4">
              {/* The seal and the direct link are transparency claims: each renders
                only when its own GuideStar URL is configured, so a charity with no
                profile shows neither rather than linking to someone else's. */}
              {hasSeal && (
                <a
                  href={siteConfig.guidestar.profileUrl}
                  aria-label={`View ${siteConfig.name} GuideStar Profile`}
                >
                  <img
                    src={assetPath('/Svgs/footerImage.svg')}
                    alt="GuideStar Platinum Seal of Transparency"
                  />
                </a>
              )}
              {isPending('guidestar') && (
                <div>
                  <p className="font-[500] text-[22px]">GuideStar / Candid Profile</p>
                  <PendingNote />
                </div>
              )}
              {hasDirectLink && (
                <Link
                  href={siteConfig.guidestar.directProfileUrl}
                  className="group relative my-4 flex w-full max-w-[230px] items-center justify-between
                border-2 border-[#2ea3f2] bg-black px-5 py-2.5 text-[#2ea3f2]
                transition-all duration-300 hover:border-transparent"
                  id="aria-font"
                >
                  <span className="text-[17px] font-medium leading-tight sm:text-[18px] md:text-[20px] transition-transform duration-300 group-hover:-translate-x-1">
                    Direct GuideStar Profile Link
                  </span>

                  <ArrowRight
                    className="h-8 w-8 translate-x-2 opacity-0 text-[#2ea3f2] transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100"
                    strokeWidth={2}
                  />
                </Link>
              )}

              {(hasEin || isPending('ein')) && (
                <p>
                  <span className="font-[500] text-[22px]">
                    {siteConfig.name} EIN: {isPending('ein') ? null : siteConfig.ein}
                  </span>
                  {isPending('ein') && <PendingNote />}
                </p>
              )}
            </div>
          </div>
        )}

        {/* Column 2: Quick Links */}
        <div className="space-y-6 px-4 sm:px-0">
          <h3 className="text-[28px] text-white">Quick Links</h3>

          <ul className="space-y-2 text-sm" id="lato-font">
            {[
              // Online Impacts is defunct: this landing page (captured
              // verbatim from onlineimpacts.org) is the site's only real
              // content, so unlike an active charity's footer this one does
              // not link to about/team/donate/volunteer/contact routes —
              // none of them exist here.
              { name: 'Home', href: '/' },
              { name: 'Free For Charity', href: siteConfig.supportedBy.url },
              // FFC footer standard: every supported charity site links back
              // to the supporting org's hub. Always rendered — keep this
              // entry when customizing a fork.
              { name: 'Supported Charity Login', href: siteConfig.supportedBy.hubUrl },
            ].map((link) => {
              const isExternal = link.href.startsWith('http')
              return (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    target={isExternal ? '_blank' : undefined}
                    rel={isExternal ? 'noopener noreferrer' : undefined}
                    className="hover:text-[#F58C23] hover:tracking-widest transition-all text-[16px] font-[500]"
                  >
                    {link.name}
                  </Link>
                </li>
              )
            })}
          </ul>

          <div className="space-y-3">
            <h4 className="text-[28px] text-white">{siteConfig.name} Policy</h4>
            <ul className="space-y-1 text-sm" id="lato-font">
              {[
                {
                  // Hardcoded on purpose: this page documents FFC's OWN
                  // donation policy, so the label must keep FFC's name even
                  // after a fork rebrands siteConfig.name. The adjacent
                  // '/donation-policy' entry is the charity's own policy.
                  name: 'Free For Charity Donation Policy',
                  href: '/free-for-charity-donation-policy',
                },
                {
                  name: 'Donation Policy',
                  href: '/donation-policy',
                },
                {
                  name: `${siteConfig.name} Privacy Policy`,
                  href: '/privacy-policy',
                },
                {
                  name: `${siteConfig.name} Cookie Policy`,
                  href: '/cookie-policy',
                },
                {
                  name: `${siteConfig.name} Terms of Service`,
                  href: '/terms-of-service',
                },
                {
                  name: `${siteConfig.name} Vulnerability Disclosure Policy`,
                  href: '/vulnerability-disclosure-policy',
                },
                {
                  name: `${siteConfig.name} Security Acknowledgement`,
                  href: '/security-acknowledgements',
                },
              ].map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="hover:text-[#F58C23] hover:tracking-widest transition-all text-[16px] font-[500]"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
              <li>
                {/* Persistent consent re-entry point (withdrawing consent must
                    stay as easy as giving it): reopens the preferences modal
                    the cookie-consent banner registers on window. */}
                <button
                  type="button"
                  onClick={() => window.openCookiePreferences?.()}
                  className="hover:text-[#F58C23] hover:tracking-widest transition-all text-[16px] font-[500]"
                >
                  Cookie Preferences
                </button>
              </li>
            </ul>
          </div>
        </div>

        {/* Column 3: Contact Us */}
        <div className="space-y-6 px-4 sm:px-0">
          <h3 className="text-[28px] text-white">Contact Us</h3>

          <div className="space-y-4 text-sm">
            <div className="flex items-start gap-3">
              <Mail className="w-10 h-10 text-orange-500 flex-shrink-0 mt-0.5" />
              <div>
                <p className="font-[500] text-[22px]">E-mail</p>
                {isPending('email') ? (
                  <PendingNote />
                ) : (
                  <a
                    href={`mailto:${siteConfig.contactEmail}`}
                    className="font-[500] text-[15px] hover:text-cyan-400 transition-colors break-all"
                    id="aria-font"
                  >
                    {siteConfig.contactEmail}
                  </a>
                )}
              </div>
            </div>

            {isPending('phone') && (
              <div className="flex items-start gap-3">
                <Phone className="w-10 h-10 text-orange-500 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-[500] text-[22px]">Call Us Today</p>
                  <PendingNote />
                </div>
              </div>
            )}

            {siteConfig.phone.display.trim() && siteConfig.phone.tel.trim() && (
              <div className="flex items-start gap-3">
                <Phone className="w-10 h-10 text-orange-500 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-[500] text-[22px]">Call Us Today</p>
                  <a
                    href={`tel:${siteConfig.phone.tel}`}
                    className="font-[500] text-[16px] hover:text-cyan-400 transition-colors"
                    id="aria-font"
                  >
                    {siteConfig.phone.display}
                  </a>
                </div>
              </div>
            )}

            {isPending('address') && (
              <div className="flex items-start gap-3">
                <MapPin className="w-10 h-10 text-orange-500 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-[500] text-[22px]">Address</p>
                  <PendingNote />
                </div>
              </div>
            )}

            {siteConfig.addresses.map((address) => (
              <a
                key={address.label}
                href={address.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-3 hover:opacity-80 transition-opacity"
              >
                <MapPin className="w-10 h-10 text-orange-500 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-[500] text-[22px]">{address.label}</p>
                  <p className="font-[500] text-[16px]" id="aria-font">
                    {address.lines.map((line, index) => (
                      <React.Fragment key={line}>
                        {line}
                        {index < address.lines.length - 1 ? <br /> : null}
                      </React.Fragment>
                    ))}
                  </p>
                  {/* The accessible name must contain the visible text
                      (WCAG 2.5.3 label-in-name), so instead of an aria-label
                      that replaces it, append screen-reader-only context. */}
                  <span className="sr-only">(opens in Google Maps)</span>
                </div>
              </a>
            ))}

            {isPending('social') && (
              <div className="pt-4">
                <p className="font-[500] text-[22px]">Social Media</p>
                <PendingNote />
              </div>
            )}
            <div className="flex gap-3 pt-4">
              {socialLinks.map(({ href, label }) => {
                const Icon = socialIconByLabel[label] ?? Link2
                return (
                  <a
                    key={`${label}-${href}`}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="bg-orange-500 p-2 rounded-full hover:bg-orange-600 transition-colors"
                  >
                    <Icon className="w-6 h-6 text-white" />
                  </a>
                )
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div
        className="mt-12 py-6 px-4 border-t border-gray-800 text-center text-[18px] font-[500] w-full"
        id="aria-font"
      >
        <p>
          © {currentYear} All Rights Reserved by {siteConfig.name}
          {/* FFC footer standard, Level 1 vs Level 2: the "US 501(c)(3)
              Non-Profit" status claim only renders once a validated EIN and
              Candid/GuideStar profile back it up (see
              hasValidatedNonprofitStatus above) — never hardcode this claim. */}
          {hasValidatedNonprofitStatus && ', a US 501(c)(3) Non-Profit'}
          {/* FFC footer standard: the "Supported by Free For Charity" attribution
              below is the permanent part to KEEP when customizing this template
              (the surrounding copyright text above is placeholder). */}
          {' | Supported by '}
          <Link
            href={siteConfig.supportedBy.url}
            className="underline text-[#2EA3F2] hover:text-[#2EA3F2] transition-colors"
          >
            {siteConfig.supportedBy.name}
          </Link>
          {manageHref && (
            <>
              {' | '}
              {/* FFC footer standard: "Manage this site" goes to this site's own
                  repository README, which explains how the charity's team edits
                  the site. Keep it when customizing. */}
              <a
                href={manageHref}
                rel="noopener"
                className="underline text-[#2EA3F2] hover:text-[#2EA3F2] transition-colors"
              >
                {MANAGE_THIS_SITE_TEXT}
              </a>
            </>
          )}
          {siteConfig.parentOrg && (
            <>
              {' | A project of '}
              <Link
                href={siteConfig.parentOrg.url}
                className="underline text-[#2EA3F2] hover:text-[#2EA3F2] transition-colors"
              >
                {siteConfig.parentOrg.name}
              </Link>
            </>
          )}
        </p>
      </div>
    </footer>
  )
}

export default Footer
