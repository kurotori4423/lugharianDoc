import MDXComponents from '@theme-original/MDXComponents';
import {V2Pending, V2Released, V2Status} from '@site/src/components/V2Release';

/** 各ページで読み込みを書かずに使えるように、公開状況の部品を登録する。 */
export default {
  ...MDXComponents,
  V2Pending,
  V2Released,
  V2Status,
};
