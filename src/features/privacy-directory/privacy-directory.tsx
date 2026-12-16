import type { Metadata } from "next";
import Link from "next/link";

import { rootMetadata } from "@/shared/metadata";
import { GoArrow } from "@/shared/ui/go-arrow";
import { Lead } from "@/shared/ui/lead";

import { policies } from "./privacy-directory.data";

const title = "プライバシーポリシー";
const description =
  "魚歴、わくせいゲーム、ひとじ、まとめサイトブロッカー、その他の生活ツールのプライバシーポリシーを掲載しています。";
const path = "/privacy/";

export const privacyDirectoryMetadata: Metadata = {
  title,
  description,
  alternates: { canonical: path },
  openGraph: { ...rootMetadata.openGraph, url: path, title, description },
  twitter: { ...rootMetadata.twitter, title, description },
};

const languageLink =
  "group inline-flex min-h-11 items-center gap-1.5 text-note hover:underline underline-offset-4";

function ToolsIcon() {
  return (
    <span
      className="grid size-12 grid-cols-2 gap-1 rounded-icon bg-mark p-2.5 shadow-icon"
      aria-hidden="true"
    >
      <span className="rounded-sm bg-ink" />
      <span className="rounded-full bg-ink" />
      <span className="rounded-sm bg-ink" />
      <span className="rounded-sm bg-ink" />
    </span>
  );
}

export function PrivacyDirectory() {
  return (
    <>
      <Lead lines={[title]} />
      <p className="mb-12 text-sub mobile:mb-8">
        お使いのアプリと言語を選んでください。
        <span lang="en" className="block text-note">
          Select an app to read its privacy policy.
        </span>
      </p>
      <nav className="mb-24 mobile:mb-16" aria-label="アプリごとのプライバシーポリシー">
        <ul className="border-t border-line">
          {policies.map(({ name, icon, href, label, labelLanguage, englishHref }) => (
            <li
              key={href}
              className="grid grid-cols-[48px_1fr_auto] items-center gap-x-4 border-b border-line py-4 mobile:grid-cols-[48px_1fr] mobile:pb-1.5"
            >
              {icon ? (
                <img
                  width={48}
                  height={48}
                  alt=""
                  src={icon}
                  className="block size-12 rounded-icon shadow-icon"
                />
              ) : (
                <ToolsIcon />
              )}
              <div className="leading-stack">
                <h2 className="font-medium">{name}</h2>
                <p className="text-note text-sub" lang={labelLanguage}>
                  {label}
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-x-6 mobile:col-start-2">
                <Link
                  href={href}
                  prefetch={false}
                  hrefLang="ja"
                  aria-label={`${name}のプライバシーポリシー 日本語`}
                  className={languageLink}
                >
                  日本語 <GoArrow />
                </Link>
                {englishHref && (
                  <Link
                    href={englishHref}
                    prefetch={false}
                    lang="en"
                    hrefLang="en"
                    aria-label={`${labelLanguage === "en" ? label : name} privacy policy in English`}
                    className={languageLink}
                  >
                    English <GoArrow />
                  </Link>
                )}
              </div>
            </li>
          ))}
        </ul>
      </nav>
    </>
  );
}
