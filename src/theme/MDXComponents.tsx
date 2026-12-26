import MDXComponents from '@theme-original/MDXComponents';
import YouTube from '@site/src/components/YouTube';
import {V2Pending, V2Released, V2Status} from '@site/src/components/V2Release';

/** 各ページで読み込みを書かずに使えるように、公開状況と動画の部品を登録する。 */
export default {
  ...MDXComponents,
  V2Pending,
  V2Released,
  V2Status,
  YouTube,
};
