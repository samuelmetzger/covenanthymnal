/* Hymn of the Month cycle, year tabs, menu, share, and newsletter.
   Same schedule as the current site (preview/index.html): a five-year cycle
   that begins in August 2025. */
(function () {
  var HOM = [
    ['Holy, Holy, Holy!', 'Be Thou My Vision', 'A Mighty Fortress Is Our God', 'Come, Thou Fount of Every Blessing', 'O Come, O Come, Emmanuel', 'Amazing Grace!', 'When I Survey the Wondrous Cross', 'In Christ Alone', 'Christ the Lord Is Risen Today', 'Crown Him with Many Crowns', 'Jesus Shall Reign', 'Come, Christians, Join to Sing'],
    ['Guide Me, O Thou Great Jehovah', 'Rejoice, the Lord Is King', 'O God Beyond All Praising', 'O God, Our Help in Ages Past', 'Come, Thou Long-Expected Jesus', 'Fairest Lord Jesus', 'O the Deep, Deep Love of Jesus!', 'And Can It Be That I Should Gain', 'Lift High the Cross', 'Great Is Thy Faithfulness', 'God Moves in a Mysterious Way', 'My Hope Is Built on Nothing Less'],
    ['Immortal, Invisible, God Only Wise', 'The King of Love My Shepherd Is', 'How Firm a Foundation', 'Now Thank We All Our God', 'O Come, All Ye Faithful', 'Praise to the Lord, the Almighty', 'O Sacred Head, Now Wounded', 'All Glory, Laud, and Honor', 'Thine Be the Glory', 'O for a Thousand Tongues to Sing', 'O Worship the King', 'Abide with Me'],
    ['All Creatures of Our God and King', 'Come, Christians, Join to Sing', 'Love Divine, All Loves Excelling', 'Come, Ye Thankful People, Come', 'Joy to the World! The Lord Is Come', 'The Church\u2019s One Foundation', 'Rock of Ages, Cleft for Me', 'Man of Sorrows! What a Name', 'Be Still, My Soul', 'All Hail the Power of Jesus\u2019 Name!', 'It Is Well with My Soul', 'There\u2019s a Wideness in God\u2019s Mercy'],
    ['Glorious Things of Thee Are Spoken', 'Come, Thou Almighty King', 'For All the Saints', 'We Gather Together', 'Once in Royal David\u2019s City', 'I Sing the Mighty Power of God', 'Praise, My Soul, the King of Heaven', 'Alas! and Did My Savior Bleed', 'What Wondrous Love Is This', 'For the Beauty of the Earth', 'I Greet Thee, Who My Sure Redeemer Art', 'He Will Hold Me Fast']
  ];
  var MONTHS = ['August', 'September', 'October', 'November', 'December', 'January', 'February', 'March', 'April', 'May', 'June', 'July'];

  function cycle(now) {
    var m = now.getMonth();
    var start = m >= 7 ? now.getFullYear() : now.getFullYear() - 1;
    var yi = (((start - 2025) % 5) + 5) % 5;
    var mi = (m - 7 + 12) % 12;
    var nyi = mi === 11 ? (yi + 1) % 5 : yi;
    var nmi = (mi + 1) % 12;
    var next1 = new Date(now.getFullYear(), m + 1, 1);
    var days = Math.max(1, Math.ceil((next1 - now) / 864e5));
    return { yi: yi, mi: mi, nyi: nyi, nmi: nmi, days: days };
  }

  function fill(name, value) {
    document.querySelectorAll('[data-fill="' + name + '"]').forEach(function (el) {
      el.textContent = value;
    });
  }

  function init() {
    var c = cycle(new Date());
    fill('now-title', HOM[c.yi][c.mi]);
    fill('now-month', MONTHS[c.mi]);
    fill('year-label', 'Year ' + (c.yi + 1));
    fill('days', String(c.days));
    fill('days-label', c.days === 1 ? 'day until' : 'days until');
    fill('next-month', MONTHS[c.nmi]);
    fill('next-title', HOM[c.nyi][c.nmi]);

    var tabs = document.querySelector('[data-year-tabs]');
    var grid = document.querySelector('[data-month-grid]');
    var status = document.querySelector('[data-year-status]');
    var year = c.yi;

    function paint() {
      if (!tabs || !grid) return;
      tabs.querySelectorAll('[role="tab"]').forEach(function (tab, i) {
        var on = i === year;
        tab.setAttribute('aria-selected', on ? 'true' : 'false');
        tab.tabIndex = on ? 0 : -1;
      });
      grid.setAttribute('aria-labelledby', 'year-tab-' + year);
      grid.replaceChildren();
      MONTHS.forEach(function (month, i) {
        var article = document.createElement('article');
        article.className = 'month';
        var isNow = year === c.yi && i === c.mi;
        if (isNow) article.classList.add('is-now');
        var name = document.createElement('p');
        name.className = 'month-name';
        name.textContent = month + (isNow ? ' \u00b7 This month' : '');
        var title = document.createElement('p');
        title.className = 'month-title';
        title.textContent = HOM[year][i];
        article.append(name, title);
        grid.append(article);
      });
      if (status) status.textContent = 'Showing Year ' + (year + 1);
    }

    if (tabs) {
      for (var i = 0; i < HOM.length; i++) {
        var button = document.createElement('button');
        button.type = 'button';
        button.className = 'year-tab';
        button.id = 'year-tab-' + i;
        button.setAttribute('role', 'tab');
        button.textContent = 'Year ' + (i + 1);
        button.addEventListener('click', function (index) {
          return function () {
            year = index;
            paint();
          };
        }(i));
        tabs.append(button);
      }
      tabs.addEventListener('keydown', function (event) {
        var items = Array.prototype.slice.call(tabs.querySelectorAll('[role="tab"]'));
        var current = items.indexOf(document.activeElement);
        if (current < 0) return;
        var next = current;
        if (event.key === 'ArrowRight') next = (current + 1) % items.length;
        else if (event.key === 'ArrowLeft') next = (current - 1 + items.length) % items.length;
        else if (event.key === 'Home') next = 0;
        else if (event.key === 'End') next = items.length - 1;
        else return;
        event.preventDefault();
        items[next].click();
        items[next].focus();
      });
      paint();
    }

    var menuButton = document.querySelector('[data-menu]');
    var nav = document.getElementById('site-nav');
    function setMenu(open) {
      if (!menuButton || !nav) return;
      nav.classList.toggle('is-open', open);
      menuButton.setAttribute('aria-expanded', open ? 'true' : 'false');
      menuButton.setAttribute('aria-label', open ? 'Close' : 'Menu');
      var label = menuButton.querySelector('.menu-label');
      if (label) label.textContent = open ? 'Close \u2715' : 'Menu \u2630';
    }
    if (menuButton && nav) {
      menuButton.addEventListener('click', function () {
        setMenu(!nav.classList.contains('is-open'));
      });
      document.addEventListener('keydown', function (event) {
        if (event.key === 'Escape' && nav.classList.contains('is-open')) {
          setMenu(false);
          menuButton.focus();
        }
      });
    }

    var shareButton = document.querySelector('[data-share]');
    var shareLabel = document.querySelector('[data-share-label]');
    if (shareButton && shareLabel) {
      shareButton.addEventListener('click', function () {
        var url = location.href.split('#')[0];
        var data = { title: 'Covenant Hymnal', url: url };
        var copied = function () {
          shareLabel.textContent = 'Link copied';
          window.setTimeout(function () { shareLabel.textContent = 'Share'; }, 1800);
        };
        var fallback = function () {
          try {
            var area = document.createElement('textarea');
            area.value = url;
            document.body.appendChild(area);
            area.select();
            document.execCommand('copy');
            area.remove();
          } catch (err) { /* leave the label unchanged if copy is unavailable */ return; }
          copied();
        };
        var finish = function () {
          if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(url).then(copied).catch(fallback);
          } else fallback();
        };
        try {
          if (navigator.share && (!navigator.canShare || navigator.canShare(data))) {
            navigator.share(data).catch(function (error) {
              if (error && error.name === 'AbortError') return;
              finish();
            });
            return;
          }
        } catch (err) { /* fall through to copy */ }
        finish();
      });
    }

    var news = document.querySelector('[data-news]');
    if (news) {
      news.addEventListener('submit', function (event) {
        event.preventDefault();
        var submit = news.querySelector('button[type="submit"]');
        if (!submit) return;
        submit.textContent = 'Subscribed';
        submit.disabled = true;
      });
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
