import type { Metadata } from "next";
import Link from "next/link";

import { rootMetadata } from "@/shared/metadata";
import { GoArrow } from "@/shared/ui/go-arrow";
import { Lead } from "@/shared/ui/lead";
import { Section } from "@/shared/ui/section";

import { groups, topics } from "./app-privacy.data";
import type { AppGroup } from "./types";

const path = "/apps/privacy/";
const title = "アプリのプライバシーポリシー";
const description =
  "このページに掲載するアプリでの入力内容の保存、共有、購入、写真や通知などの取り扱いについて説明します。";

export const appPrivacyMetadata: Metadata = {
  title,
  description,
  alternates: { canonical: path },
  openGraph: { ...rootMetadata.openGraph, url: path, title, description },
  twitter: { ...rootMetadata.twitter, title, description },
  robots: { index: false },
};

const link = "underline decoration-line underline-offset-4 hover:decoration-ink";
const heading = "font-medium text-base mb-1.5";

function AppList({ group }: { group: AppGroup }) {
  const id = `group-${group.id}`;
  return (
    <section aria-labelledby={id} className="mt-12">
      <div className="flex items-baseline justify-between border-b border-line pb-2">
        <h3 id={id} className="scroll-mt-8 text-base font-medium">
          {group.title}
        </h3>
        <a href="#directory" className="py-2 text-note text-sub underline-offset-4 hover:underline">
          分類に戻る ↑
        </a>
      </div>
      <ul>
        {group.apps.map(({ slug, name, topics: appTopics }) => (
          <li
            key={slug}
            id={slug}
            className="scroll-mt-8 border-b border-line py-3.5 target:-mx-3 target:bg-mark/15 target:px-3"
          >
            <div className="grid grid-cols-[44px_minmax(0,1fr)_auto] items-center gap-x-3 mobile:gap-x-2">
              <img
                src={`/icons/mvp/${slug}.svg`}
                alt=""
                width={44}
                height={44}
                loading="lazy"
                className="block size-11 rounded-icon shadow-icon"
              />
              <div>
                <h4 className="leading-stack font-medium">{name}</h4>
                <div className="mt-0.5 flex flex-wrap gap-x-3 text-note text-sub">
                  <a href="#common" className={link}>
                    {appTopics.length ? "共通事項" : "共通事項のみ"}
                  </a>
                  {appTopics.map((key) => (
                    <a href={`#topic-${key}`} key={key} className={link}>
                      {topics[key].name}
                    </a>
                  ))}
                </div>
              </div>
              <a
                href={`https://kuwabaky.github.io/mvp/${slug}/`}
                aria-label={`${name}のサポート`}
                className="group inline-flex min-h-11 items-center justify-end gap-1 text-note underline-offset-4 hover:underline"
              >
                サポート <GoArrow />
              </a>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function AppPrivacy() {
  return (
    <>
      <Lead lines={["アプリの", "プライバシーポリシー"]} />
      <p className="max-w-about">
        このポリシーは、
        <a href="#directory" className={link}>
          対象アプリ一覧
        </a>
        に掲載したアプリに適用します。各アプリ名の下にある項目を選ぶと、該当する説明を読めます。
      </p>
      <p className="mt-4 mb-16 text-note text-sub">
        <time dateTime="2026-12-17">2026年12月17日</time> 制定
      </p>
      <Section id="common" title="共通事項">
        <div className="space-y-7 pt-6">
          <div>
            <h3 className={heading}>入力内容と利用履歴</h3>
            <p>
              対象アプリはアカウント登録を求めません。入力内容や操作履歴を開発者のサーバーに送らず、広告の表示や利用状況の解析も行いません。
            </p>
          </div>
          <div>
            <h3 className={heading}>端末への保存と削除</h3>
            <p>
              入力内容や設定を保存する場合は、端末内のアプリ専用の領域に保存します。アプリを削除すると、その領域のデータも削除されます。OSのバックアップや書き出したファイルは別に管理されます。
            </p>
          </div>
          <div>
            <h3 className={heading}>共有</h3>
            <p>共有先を選んだ場合は、その相手やサービスに内容が渡ります。</p>
          </div>
          <div>
            <h3 className={heading}>アプリ内の購入と復元</h3>
            <p>
              購入と復元はAppleが処理します。アプリは検証済みの取引を使って購入状態を確認します。開発者はカード情報を取得しません。
            </p>
          </div>
          <div>
            <h3 className={heading} id="contact">
              お問い合わせ
            </h3>
            <p>
              お問い合わせは{" "}
              <a href="mailto:support@kuwabaky.com" className={link}>
                support@kuwabaky.com
              </a>{" "}
              へ。お送りいただいたメールはご相談への対応にだけ利用し、対応に必要な期間を過ぎたら削除します。
            </p>
          </div>
        </div>
      </Section>

      <Section id="topics" title="機能ごとの取り扱い">
        <p className="pt-6">
          以下の説明は、
          <a href="#directory" className={link}>
            一覧
          </a>
          でアプリ名の下に該当する項目がある場合に適用します。
        </p>
        <dl className="mt-6 space-y-6">
          {Object.entries(topics).map(([key, topic]) => (
            <div key={key} id={`topic-${key}`} className="scroll-mt-8 target:bg-mark/15">
              <dt className={heading}>{topic.name}</dt>
              <dd>{topic.description}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section id="directory" title="対象アプリ一覧">
        <nav aria-label="アプリの分類" className="mt-5 flex flex-wrap gap-x-6">
          {groups.map((group) => (
            <a key={group.id} href={`#group-${group.id}`} className={`py-2 ${link}`}>
              {group.title}
            </a>
          ))}
        </nav>
        {groups.map((group) => (
          <AppList key={group.id} group={group} />
        ))}
      </Section>

      <nav
        aria-label="関連ページ"
        className="mb-16 flex flex-wrap justify-between gap-3 text-note text-sub"
      >
        <Link href="/privacy/" prefetch={false} className={link}>
          プライバシーポリシーの目次へ
        </Link>
        <a href="#common" className={link}>
          共通事項に戻る ↑
        </a>
      </nav>
    </>
  );
}
