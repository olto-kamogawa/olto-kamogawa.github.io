/* TYPE BPM（oltostudio.jp/typebpm/）のアクセス解析（Google アナリティクス 4）
 * ・Sound Visualizer のデモと同じ GA4 のIDを使う（index.html の data-ga）。アーティファクト版には入れない
 * ・人数・滞在時間は GA4 が自動で数える。ここでは操作を tb_ で始まる名前で記録する
 * ・書き出したときに入力していた文字も送る（DK決定 2026-12-14、最大100文字。入力欄の下と説明ページに明記）
 * ・読み込んだフォントや音声のファイル名・中身は送らない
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
	var cfg = { content_group: 'typebpm' };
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

	var $ = function (i) { return document.getElementById(i); };
	function st() { try { return JSON.parse(localStorage.getItem('hanemoji') || '{}'); } catch (e) { return {}; } }
	function kinds(t) { // 文字の種類（集計しやすいように）
		var k = [];
		if (/[぀-ゟ]/.test(t)) k.push('hira');
		if (/[゠-ヿ]/.test(t)) k.push('kata');
		if (/[一-鿿]/.test(t)) k.push('kanji');
		if (/[A-Za-z]/.test(t)) k.push('latin');
		if (/[0-9]/.test(t)) k.push('num');
		if (/[^぀-ヿ一-鿿A-Za-z0-9\s]/.test(t)) k.push('symbol');
		return k.join('+') || 'none';
	}
	function motion() { var m = $('sm2'); return m ? (m.textContent.match(/^\d{3}/) || [''])[0] : ''; }
	function sel(e) { return e ? String(e.value) : ''; }
	function settings() {
		var S = st(), t = String(S.text || '').trim(), font = String(S.font || '');
		var q = document.querySelector('#qs [aria-pressed=true],#qs [aria-checked=true]');
		return {
			motion: motion(),
			font: /^User /.test(font) ? '(upload)' : font.slice(0, 60),
			weight: S.weight || '',
			color_mode: S.colMode || '',
			bpm: Math.round(+S.bpm || 0),
			meter: S.meter || '',
			speed: S.speed || '',
			amp: S.amp, ls: S.ls,
			text: Array.from(t).slice(0, 100).join(''),
			text_len: Array.from(t).length,
			text_kind: kinds(t),
			res: sel($('xRes')), fps: sel($('xFps')), beats: sel($('xBeats')),
			bg: sel($('xBg')) || 'transparent',
			quality: q ? (q.dataset.q || q.textContent.trim().slice(0, 12)) : ''
		};
	}
	function ev(name, p) { gtag('event', name, p || {}); }
	// 書き出しの記録をDKのスプレッドシートにも1行ずつ残す（Apps Script の受け口。URLは index.html の data-log）
	var logUrl = me.dataset.log || '';
	function rawLog(p) {
		if (!/^https:\/\/script\.google\.com\//.test(logUrl)) return;
		var d = { k: 'typebpm1', lang: (navigator.language || '').slice(0, 10) };
		for (var k in p) d[k] = p[k];
		try { fetch(logUrl, { method: 'POST', mode: 'no-cors', keepalive: true, headers: { 'Content-Type': 'text/plain' }, body: JSON.stringify(d) }); } catch (e) {}
	}
	// 「書き出さずに使う」のURLコピー（tb_url_copy）と、OBSで開かれた回数（tb_live）も同じシートに1行ずつ残す（2026-12-18）
	// 形式の列に copy-obs / copy-share / obs-live と書くので、書き出し（webm/gif/png）と区別して集計できる
	function urlLog(name, p) {
		var r;
		if (name === 'tb_url_copy') {
			r = settings();
			r.format = p.kind === 'live' ? 'copy-obs' : 'copy-share';
			r.res = r.fps = r.beats = r.bg = r.quality = '';
		} else if (name === 'tb_font_promo') {
			// 書体一覧の上の紹介枠（BOOTHへのリンク）が押された回数（2026-12-31）。形式の列は font-promo、画質の列に free / paid
			r = settings();
			r.format = 'font-promo';
			r.font = String(p.font || '').slice(0, 60);
			r.res = r.fps = r.beats = r.bg = '';
			r.quality = p.free === '1' ? 'free' : 'paid';
		} else {
			var q = new URLSearchParams(location.search), t = String(p.text || '').trim(), f = String(p.font || '');
			r = {
				format: 'obs-live', motion: (q.get('m') || '').slice(0, 3),
				font: /^User /.test(f) ? '(upload)' : f.slice(0, 60), weight: q.get('w') || '',
				color_mode: q.get('c') ? 'url' : '', bpm: Math.round(+p.bpm || 0), meter: '',
				speed: q.get('sp') || '', amp: q.get('amp') || '', ls: q.get('ls') || '',
				text: Array.from(t).slice(0, 100).join(''), text_len: Array.from(t).length, text_kind: kinds(t),
				res: '', fps: '', beats: '', bg: 'transparent', quality: ''
			};
		}
		rawLog(r);
	}
	var gtag0 = window.gtag;
	window.gtag = function (a, b, c) {
		if (a === 'event' && (b === 'tb_url_copy' || b === 'tb_live' || b === 'tb_font_promo')) { try { urlLog(b, c || {}); } catch (e) {} }
		return gtag0.apply(this, arguments);
	};

	// 書き出しの結果（画面のメッセージで判断する）
	var last = '';
	function watchMsg() {
		var m = $('xMsg');
		if (!m) return;
		new MutationObserver(function () {
			var t = m.textContent;
			if (t === last) return;
			last = t;
			var fmt = /WebM/.test(t) ? 'webm' : /MP4/.test(t) ? 'mp4' : /PNG/.test(t) ? 'png' : /GIF/.test(t) ? 'gif' : '';
			if (/保存しました/.test(t)) {
				var p = settings(); p.format = fmt;
				// 「画像と合わせて書き出す」から書き出したときは、背景を image と記録する（2026-12-22）
				var dl = $('xDlg'); if (dl && dl.classList.contains('icMode')) p.bg = 'image';
				ev('tb_export', p); rawLog(p);
			}
			else if (/失敗|できませんでした|対応していません/.test(t)) ev('tb_export_fail', { reason: t.slice(0, 40) });
			else if (/キャンセル/.test(t)) ev('tb_export_cancel');
		}).observe(m, { childList: true, characterData: true, subtree: true });
	}
	document.addEventListener('click', function (e) {
		var b = e.target.closest && e.target.closest('button');
		if (!b) return;
		if (b.id === 'xOpen' || (b.classList.contains('go') && b.classList.contains('big') && !b.classList.contains('icOpen'))) ev('tb_export_open');
		else if (b.id === 'srcDesk') ev('tb_audio', { src: 'desktop' });
	}, true);
	document.addEventListener('change', function (e) {
		var t = e.target;
		if (t.id === 'file') ev('tb_audio', { src: 'file' });
		else if (t.id === 'fontFile') ev('tb_font_upload'); // ファイル名は送らない
	}, true);

	// ページ下に解析の説明へのリンクを小さく出す
	function note() {
		watchMsg();
		var f = document.querySelector('footer p');
		if (!f || $('gaNote')) return;
		var a = document.createElement('a');
		a.id = 'gaNote';
		a.href = 'https://oltostudio.jp/privacy/';
		a.target = '_blank';
		a.rel = 'noopener';
		a.textContent = 'アクセス解析について';
		a.style.cssText = 'margin-left:12px;color:inherit;text-decoration:underline;';
		f.appendChild(a);
		// 入力欄の下に、書き出し時の文字を記録することを書く
		var tx = $('txt');
		if (tx && !$('gaTxtNote')) {
			var n = document.createElement('p');
			n.id = 'gaTxtNote';
			n.textContent = '書き出したときの文字は、サービス改善のため記録します。個人情報は入力しないでください。';
			n.style.cssText = 'margin:8px 0 0;font-size:12px;line-height:1.6;color:var(--k-mute,#6a7183);';
			var host = tx.closest('.lgInput') || tx;
			var row = host.parentElement && host.parentElement.closest('.row,.fxRow,section,div') || host.parentElement;
			(row || host).insertAdjacentElement('afterend', n);
		}
	}
	if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', note);
	else note();
})();
