import { expect, test, type Locator } from '@playwright/test';

// /lp の「ご利用者さまの声」：PC／スマホとも同じ2項目＋注釈を出す（出し分けなし）。

const NOTE = '※推奨評価（5段階）で4以上と回答した方の割合';

/** 表示中のバーを [ラベル, ％表記, バー幅の割合(%・小数第1位)] で読み出す */
const readBars = (list: Locator) =>
	list.locator('.voice-bar').evaluateAll((bars) =>
		bars.map((bar) => {
			const track = bar.querySelector('.voice-bar__track') as HTMLElement;
			const fill = bar.querySelector('.voice-bar__fill') as HTMLElement;
			return [
				bar.querySelector('.voice-bar__label')?.textContent?.trim(),
				bar.querySelector('.voice-bar__percent')?.textContent?.trim(),
				Math.round(
					(fill.getBoundingClientRect().width / track.getBoundingClientRect().width) * 1000
				) / 10
			];
		})
	);

for (const [name, viewport] of [
	['PC（広い画面）', { width: 1280, height: 900 }],
	['スマホ（狭い画面）', { width: 393, height: 852 }]
] as const) {
	test.describe(name, () => {
		test.use({ viewport });

		test('2項目と注釈を出す', async ({ page }) => {
			await page.goto('/lp');
			const section = page.locator('#voice');
			await section.scrollIntoViewIfNeeded();

			await expect(
				section.getByRole('heading', { level: 2, name: 'ご利用者さまの声' })
			).toBeVisible();
			await expect(section.getByText('利用者アンケート（回答数41件）')).toBeVisible();

			const bars = page.getByTestId('survey-voice');
			await expect(bars).toBeVisible();
			expect(await readBars(bars)).toEqual([
				['継続して使用したい', '87.8%', 87.8],
				['他の方にもおすすめしたい', '92.7%', 92.7]
			]);

			await expect(section.locator('.voice-note')).toHaveText(NOTE);
		});
	});
}

test('「手技を振動に」と「選べる2つのプラン」のあいだに置く', async ({ page }) => {
	await page.goto('/lp');
	const order = await page
		.locator('.lp > section')
		.evaluateAll((sections) => sections.map((s) => s.id));
	const i = order.indexOf('voice');
	expect(order.slice(i - 1, i + 2)).toEqual(['technique', 'voice', 'sets']);
});
