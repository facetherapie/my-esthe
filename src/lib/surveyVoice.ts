// 利用者アンケート（回答数41件）の掲載データ。
// 「ご利用者さまの声」セクション（$lib/SurveyVoiceSection.svelte）はこの定義だけを見て描画する。
// PC／スマホで項目は出し分けない（デザインはスマホ版のみ・PC は同じ内容をコンテナ幅で表示）。
// 2026-12 差し替え（DSP-20261214-WE01）：旧8項目・4グループ・featured の仕組みは廃止。

export type SurveyItem = {
	label: string;
	/** 回答者に占める割合（%）。小数第1位まで（例 87.8） */
	percent: number;
};

export const SURVEY_RESPONSES = 41;

export const SURVEY_ITEMS: SurveyItem[] = [
	{ label: '継続して使用したい', percent: 87.8 },
	{ label: '他の方にもおすすめしたい', percent: 92.7 }
];

export const SURVEY_NOTE = '※推奨評価（5段階）で4以上と回答した方の割合';
