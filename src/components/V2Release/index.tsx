import type {ReactNode} from 'react';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import {isReleased, type ProductId, type ReleaseTarget} from '@site/src/data/v2Release';

type ConditionProps = {
  of: ReleaseTarget;
  children: ReactNode;
};

/** 対象の商品がすべて公開済みのときだけ、中身を表示する。 */
export function V2Released({of, children}: ConditionProps): ReactNode {
  return isReleased(of) ? children : null;
}

/** 対象の商品に準備中のものがあるときだけ、中身を表示する。 */
export function V2Pending({of, children}: ConditionProps): ReactNode {
  return isReleased(of) ? null : children;
}

/** 商品一覧の表に、v2.0対応版の公開状況を表示する。 */
export function V2Status({of}: {of: ProductId}): ReactNode {
  const {i18n} = useDocusaurusContext();
  const labels = i18n.currentLocale === 'ja'
    ? {released: '公開中', pending: '準備中'}
    : {released: 'Available', pending: 'In preparation'};
  return isReleased(of) ? <strong>{labels.released}</strong> : labels.pending;
}
