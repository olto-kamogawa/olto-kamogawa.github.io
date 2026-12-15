/* ブラウザ版デモ（oltostudio.jp）だけで使うアクセス解析（Google アナリティクス 4）
 * ・tools/make-demo.cmake に -DGA_ID=G-… を付けたときだけ、デモの index.html から読み込まれる。
 *   OBS の設定画面（panel.html）・描画ページには入らない（プラグインの中では外部のURLを読み込まない決まり）
 * ・人数・滞在時間は GA4 が自動で数える。ここでは、デモでの操作を demo_ で始まる名前で記録する
 *   （送るのは「どのボタンを押したか」だけ。設定の値・名前・画像・音は送らない）
 * ・説明ページ：https://oltostudio.jp/privacy/ */
(function () {
	var me = document.currentScript, id = me && me.dataset.ga;
	if (!id || !/^G-[A-Z0-9]+$/.test(id)) return;
	window.dataLayer = window.dataLayer || [];
	function gtag() { window.dataLayer.push(arguments); }
	window.gtag = gtag;
	gtag('js', new Date());
	// アプリごとの集計用（GA4 のコンテンツグループ）。olto-infra #7 の設計どおり content_group でアプリを区別する
	// 自分のアクセスは、一度 ?internal=1 を付けて開くとこのブラウザでは internal として送る（GA4 のデータフィルタで除外）。?internal=0 で解除
	var cfg = { content_group: 'sound_visualizer' };
	try {
		var iq = new URLSearchParams(location.search).get('internal');
		if (iq === '1') localStorage.setItem('olto_internal', '1');
		else if (iq === '0') localStorage.removeItem('olto_internal');
		if (localStorage.getItem('olto_internal') === '1') cfg.traffic_type = 'internal';
	} catch (e) {}
	gtag('config', id, cfg);
	var s = document.createElement('script');
	s.async = true;
	s.src = 'https://www.googletagmanager.com/gtag/js?id=' + id;
	document.head.appendChild(s);

	var count = 0;
	function ev(name, p) {
		count++;
		p = p || {};
		p.n = count; // このページを開いてから何回目の操作か
		gtag('event', name, p);
	}
	document.addEventListener('click', function (e) {
		var t = e.target.closest && e.target.closest('button, a');
		if (!t) return;
		if (t.classList.contains('kind-btn')) ev('demo_kind', { kind: t.dataset.kind });
		else if (t.classList.contains('style-card') && t.dataset.style) ev('demo_style', { style: t.dataset.style });
		else if (t.classList.contains('theme-card')) ev('demo_theme', { theme: t.dataset.theme });
		else if (t.dataset.tab && t.closest('#tabs')) ev('demo_tab', { tab: t.dataset.tab });
		else if (t.id === 'dlLink') ev('demo_download');
		else if (t.id === 'presetExport') ev('demo_export');
		else if (t.id === 'presetImport') ev('demo_import');
		else if (t.id === 'presetSave') ev('demo_preset_save');
	}, true);
	document.addEventListener('change', function (e) {
		var t = e.target;
		if (t.id === 'audioSrc') ev('demo_audio', { audio: String(t.value).slice(0, 20) });
		else if (t.id === 'target') ev('demo_target', { target: String(t.value).slice(0, 2) });
	}, true);

	// 画面の下のお知らせの横に、解析の説明へのリンクを小さく出す
	function note() {
		var live = document.getElementById('live');
		if (!live || document.getElementById('gaNote')) return;
		var a = document.createElement('a');
		a.id = 'gaNote';
		a.href = 'https://oltostudio.jp/privacy/';
		a.target = '_blank';
		a.rel = 'noopener';
		a.textContent = 'アクセス解析について';
		a.style.cssText = 'margin-left:12px;color:var(--muted);font-size:var(--fs-xs);text-decoration:underline;';
		live.appendChild(a);
	}
	if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', note);
	else note();
})();
