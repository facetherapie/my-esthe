import { describe, expect, it } from 'vitest';
import { SURVEY_ITEMS, SURVEY_NOTE, SURVEY_RESPONSES } from './surveyVoice';

describe('利用者アンケートの掲載データ', () => {
	it('回答数は41件', () => {
		expect(SURVEY_RESPONSES).toBe(41);
	});

	it('掲載項目は 継続して使用したい87.8% / 他の方にもおすすめしたい92.7% の2項目（この順）', () => {
		expect(SURVEY_ITEMS.map((i) => [i.label, i.percent])).toEqual([
			['継続して使用したい', 87.8],
			['他の方にもおすすめしたい', 92.7]
		]);
	});

	it('注釈は推奨評価の基準', () => {
		expect(SURVEY_NOTE).toBe('※推奨評価（5段階）で4以上と回答した方の割合');
	});

	it('割合はすべて 0〜100・小数第1位まで（バー幅にそのまま使う）', () => {
		for (const item of SURVEY_ITEMS) {
			expect(item.percent).toBeGreaterThanOrEqual(0);
			expect(item.percent).toBeLessThanOrEqual(100);
			expect(Number.isInteger(item.percent * 10)).toBe(true);
		}
	});
});
