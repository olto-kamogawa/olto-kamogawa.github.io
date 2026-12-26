/* 星空の配信画面 色合わせシミュレーター（oltostudio.jp/star-screen-simulator/）のアクセス解析（Google アナリティクス 4）
 * ・サイト共通のIDを使い、content_group でこのページを区別する
 * ・人数・滞在時間は GA4 が自動で数える。ここではBOOTHへのリンクが押された回数だけを足す。選んだ色は送らない
 * ・説明ページ：https://oltostudio.jp/privacy/ */
(function () {
	var me = document.currentScript, id = me && me.dataset.ga;
	if (!id || !/^G-[A-Z0-9]+$/.test(id)) return;
	window.dataLayer = window.dataLayer || [];
	function gtag() { window.dataLayer.push(arguments); }
	window.gtag = gtag;
	gtag('js', new Date());
	// 自分のアクセスは、一度 ?internal=1 を付けて開くと集計から外れる（?internal=0 で解除）
	var cfg = { content_group: 'star_screen_simulator', page_location: location.href.split('#')[0] };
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
		var a = e.target.closest && e.target.closest('a[href*="booth.pm"]');
		if (a) gtag('event', 'cta_click', { cta_type: 'booth', cta_place: 'notes', item_id: 'star_screen' });
	});
})();
