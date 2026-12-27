/* 勝利数カウンター（oltostudio.jp/win-counter/）のアクセス解析（Google アナリティクス 4）
 * ・サイト共通のIDを使い、content_group でこのページを区別する
 * ・人数・滞在時間は GA4 が自動で数える。ここではZIPとマニュアルが押された回数だけを足す
 * ・説明ページ：https://oltostudio.jp/privacy/ */
(function () {
	var me = document.currentScript, id = me && me.dataset.ga;
	if (location.hostname !== 'oltostudio.jp' || !id) return;
	window.dataLayer = window.dataLayer || [];
	function gtag() { window.dataLayer.push(arguments); }
	gtag('js', new Date());
	// 自分のアクセスは、一度 ?internal=1 を付けて開くと集計から外れる（?internal=0 で解除）
	var cfg = { content_group: 'win_counter' };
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
	document.addEventListener('click', function (e) {
		var a = e.target.closest && e.target.closest('a[data-item]');
		if (a) gtag('event', 'wc_download', { item_id: 'win_counter_' + a.dataset.item, cta_type: 'download', cta_place: 'win_counter' });
	});
})();
