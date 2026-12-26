import type {ReactNode} from 'react';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';

/** YouTubeの動画を、本文の幅に合わせて埋め込む。日本語以外のページでは、そのページの言語の字幕を最初から表示する。 */
export default function YouTube({id, title}: {id: string; title: string}): ReactNode {
  const {i18n} = useDocusaurusContext();
  const locale = i18n.currentLocale;
  const params = new URLSearchParams({hl: locale, rel: '0'});
  if (locale !== i18n.defaultLocale) {
    params.set('cc_load_policy', '1');
    params.set('cc_lang_pref', locale);
  }
  return (
    <iframe
      src={`https://www.youtube-nocookie.com/embed/${id}?${params}`}
      title={title}
      style={{display: 'block', width: '100%', aspectRatio: '16 / 9', border: 0, marginBottom: '1.25rem'}}
      allow="encrypted-media; fullscreen; picture-in-picture; web-share"
      referrerPolicy="strict-origin-when-cross-origin"
      loading="lazy"
      allowFullScreen
    />
  );
}
