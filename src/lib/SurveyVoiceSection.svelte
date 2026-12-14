<!-- 「ご利用者さまの声」… 利用者アンケートの結果を棒グラフで見せるセクション。
     データは $lib/surveyVoice の単一定義（2項目＋注釈）。
     デザイン（Figma 赤枠・2026-12 差し替え DSP-20261214-WE01）：スマホ版アートボードのみ。
       PC 専用デザインは無いため、PC／スマホで出し分けず同じ内容を LP カラム幅（max 480px）で表示する。
       白背景・中央揃え・縦積み／見出し 28px（明朝）／小見出し 18px／ラベル 16px／数値 24px／注釈 14px
       棒グラフは画像ではなくコードで描画：ラベル左・％右、その下に全幅トラック（薄グレー）＋％幅のバー（濃チャコール） -->
<script lang="ts">
	import { SURVEY_ITEMS, SURVEY_NOTE, SURVEY_RESPONSES } from '$lib/surveyVoice';
</script>

<section id="voice" class="voice" data-ga-section="voice" aria-labelledby="voice-heading">
	<h2 id="voice-heading" class="voice-heading">ご利用者さまの声</h2>
	<p class="voice-sub">利用者アンケート（回答数{SURVEY_RESPONSES}件）</p>

	<ul class="voice-bars" data-testid="survey-voice">
		{#each SURVEY_ITEMS as item (item.label)}
			<li class="voice-bar">
				<div class="voice-bar__row">
					<span class="voice-bar__label">{item.label}</span>
					<span class="voice-bar__percent">{item.percent}%</span>
				</div>
				<div class="voice-bar__track" aria-hidden="true">
					<div class="voice-bar__fill" style="width: {item.percent}%"></div>
				</div>
			</li>
		{/each}
	</ul>

	<p class="voice-note">{SURVEY_NOTE}</p>
</section>

<style>
	.voice {
		--ink: #000;
		--ink-sub: #4d4d4d;
		--bar: #3a3a3a;
		--track: #e6e6e6;
		padding: 56px 24px 64px;
		background-color: #fff;
		color: var(--ink);
		text-align: center;
	}

	/* LP の見出し（.heading）と同じ 28px・393px 未満では比例縮小 */
	.voice-heading {
		font-size: min(28px, 6.9vw);
		font-weight: 400;
		line-height: 1.43;
		letter-spacing: 0.02em;
	}

	.voice-sub {
		margin-top: 12px;
		font-size: min(18px, 4.6vw);
		line-height: 1.5;
		letter-spacing: 0.02em;
	}

	.voice-bars {
		margin: 32px 0 0;
		padding: 0;
		list-style: none;
		text-align: left;
	}

	.voice-bar + .voice-bar {
		margin-top: 24px;
	}

	.voice-bar__row {
		display: flex;
		align-items: baseline;
		justify-content: space-between;
		gap: 12px;
	}

	.voice-bar__label {
		font-size: min(16px, 4.1vw);
		line-height: 1.5;
		letter-spacing: 0.02em;
	}

	.voice-bar__percent {
		flex: none;
		font-size: min(24px, 6.1vw);
		line-height: 1.3;
		letter-spacing: 0.02em;
		font-variant-numeric: tabular-nums;
	}

	.voice-bar__track {
		margin-top: 8px;
		height: 12px;
		border-radius: 9999px;
		background-color: var(--track);
		overflow: hidden;
	}

	.voice-bar__fill {
		height: 100%;
		border-radius: 9999px;
		background-color: var(--bar);
	}

	.voice-note {
		margin-top: 10px;
		color: var(--ink-sub);
		font-size: min(14px, 3.6vw);
		line-height: 1.6;
		letter-spacing: 0.02em;
		text-align: left;
	}
</style>
