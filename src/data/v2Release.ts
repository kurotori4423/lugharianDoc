/**
 * 商品ごとの、v2.0対応版の公開状況。
 *
 * BOOTHでv2.0対応版を公開したら、その商品を true にする。
 * 日本語と英語の両方で、公開状況の表示と案内文が切り替わる。
 */
export const v2Released = {
  /** ルーガン族 - Lugharian -（Wolf） */
  wolf: true,
  /** ～ルーガン族～大型ネコ科エディション（BigCat） */
  bigcat: false,
  /** スポーツウェアセット */
  sportswear: false,
  /** ビキニ水着 */
  bikini: false,
  /** 甚平 */
  jinbei: false,
  /** ハーネス＋ジョックストラップ */
  harness: false,
  /** 逆バニー */
  reverseBunny: false,
  /** NSFWパーツセット */
  nsfw: false,
};

export type ProductId = keyof typeof v2Released;

const outfits: ProductId[] = ['sportswear', 'bikini', 'jinbei', 'harness', 'reverseBunny'];

/** 案内文の出し分けに使う、商品のまとまり。 */
export const productGroups = {
  outfits,
  all: Object.keys(v2Released) as ProductId[],
};

export type ReleaseTarget = ProductId | keyof typeof productGroups;

/** 対象の商品がすべて公開済みなら true を返す。 */
export function isReleased(target: ReleaseTarget): boolean {
  const ids = target in productGroups
    ? productGroups[target as keyof typeof productGroups]
    : [target as ProductId];
  return ids.every((id) => v2Released[id]);
}
