/* ==========================================================================
   Khaterapps — page rendering
   Each page is a small shell: <body data-page="home|app" data-app="<id>">
   The header, the app list, the app page, the feedback form and the footer
   are all built here from assets/js/data.js.
   ========================================================================== */
(function () {
  "use strict";

  var ICON = {
    download:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v12"/><path d="m7 11 5 5 5-5"/><path d="M4 21h16"/></svg>',
    back:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 6 6 6-6 6"/></svg>',
    down:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>',
    info:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 11v5"/><path d="M12 8h.01"/></svg>',
    mail:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="3"/><path d="m4 7 8 6 8-6"/></svg>',
    check:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m20 6-11 11-5-5"/></svg>',
    play:
      '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5.4a1 1 0 0 1 1.53-.85l10.2 6.6a1 1 0 0 1 0 1.7l-10.2 6.6A1 1 0 0 1 8 18.6Z"/></svg>',
    external:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 16 16 8"/><path d="M9 8h7v7"/></svg>'
,
    android:
      '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.523 15.3414c-.5511 0-.9993-.4486-.9993-.9997s.4483-.9993.9993-.9993c.5511 0 .9993.4483.9993.9993.0001.5511-.4482.9997-.9993.9997m-11.046 0c-.5511 0-.9993-.4486-.9993-.9997s.4482-.9993.9993-.9993c.5511 0 .9993.4483.9993.9993 0 .5511-.4483.9997-.9993.9997m11.4045-6.02l1.9973-3.4592a.416.416 0 00-.1521-.5676.416.416 0 00-.5676.1521l-2.0223 3.503C15.5902 8.2439 13.8533 7.8508 12 7.8508s-3.5902.3931-5.1367 1.0989L4.841 5.4467a.4161.4161 0 00-.5677-.1521.4157.4157 0 00-.1521.5676l1.9973 3.4592C2.6889 11.1867.3432 14.6589 0 18.761h24c-.3435-4.1021-2.6892-7.5743-6.1185-9.4396"/></svg>'
  };

  function esc(value) {
    return String(value == null ? "" : value).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  function appById(id) {
    for (var i = 0; i < APPS.length; i++) {
      if (APPS[i].id === id) return APPS[i];
    }
    return null;
  }

  /* ---------- shared blocks ---------------------------------------------- */

  function header() {
    return [
      '<header class="site-header">',
      '  <div class="wrap">',
      '    <a class="brand" href="index.html">',
      '      <img src="assets/img/logo.png" alt="">',
      '      <span class="brand-name">' + esc(SITE.name) + "</span>",
      "    </a>",
      '    <nav class="nav">',
      '      <a href="index.html#apps">التطبيقات</a>',
      '      <a href="index.html#about">عن الموقع</a>',
      "    </nav>",
      "  </div>",
      "</header>"
    ].join("\n");
  }

  function footer() {
    return [
      '<footer class="site-footer">',
      '  <div class="wrap">',
      '    <div class="foot-brand">',
      '      <img src="assets/img/logo-96.png" alt="">',
      "      <span><b>" + esc(SITE.name) + "</b> · " + esc(SITE.owner) + "</span>",
      "    </div>",
      '    <div class="foot-links">',
      '      <a href="' + esc(SITE.tiktok) + '" target="_blank" rel="noopener">' + esc(SITE.tiktokLabel) + "</a>",
      "      <span>© " + esc(SITE.year) + "</span>",
      "    </div>",
      "  </div>",
      "</footer>"
    ].join("\n");
  }

  /* Games are landscape-only: a wide shot gets a screen frame, not a phone. */
  function wideShot(shot, app) {
    return [
      '<figure class="shot shot-wide">',
      '  <div class="screen">',
      '    <img src="' + esc(shot.src) + '" alt="' + esc(shot.alt || app.name) + '" loading="lazy">',
      "  </div>",
      shot.caption ? "<figcaption>" + esc(shot.caption) + "</figcaption>" : "",
      "</figure>"
    ].join("\n");
  }

  function phoneShot(shot, app) {
    if (shot.wide) return wideShot(shot, app);
    return [
      '<figure class="shot">',
      '  <div class="phone">',
      '    <span class="notch"></span>',
      '    <img src="' + esc(shot.src) + '" alt="' + esc(shot.alt || app.name) + '" loading="lazy">',
      "  </div>",
      shot.caption ? "<figcaption>" + esc(shot.caption) + "</figcaption>" : "",
      "</figure>"
    ].join("\n");
  }

  /* ---------- home -------------------------------------------------------- */

  function appRow(app) {
    var tags = [];
    if (app.platform) tags.push('<span class="tag">' + esc(app.platform) + "</span>");
    if (app.sizeLabel) tags.push('<span class="tag">' + esc(app.sizeLabel) + "</span>");
    if (app.status) tags.push('<span class="tag tag-status">' + esc(app.status) + "</span>");
    var btnClass = "btn btn-primary btn-sm" + (app.glow ? " btn-glow" : "");

    return [
      '<article class="app-row">',
      '  <div class="app-row-main">',
      '    <div class="app-row-head">',
      '      <img class="app-icon" src="' + esc(app.icon) + '" alt="أيقونة ' + esc(app.name) + '">',
      "      <div>",
      '        <h3><a href="' + esc(app.page) + '">' + esc(app.name) + "</a></h3>",
      '        <p class="sub">' + esc(app.tagline) + "</p>",
      "      </div>",
      "    </div>",
      '    <p class="desc">' + esc(app.summary) + "</p>",
      '    <div class="meta-row">\n      ' + tags.join("\n      ") + "\n    </div>",
      "  </div>",
      '  <div class="app-row-actions">',
      '    <a class="' + btnClass + '" href="' + esc(app.page) + '">التفاصيل</a>',
      "  </div>",
      "</article>"
    ].join("\n");
  }

  function tabKinds() {
    return [
      { kind: "app", label: "التطبيقات" },
      { kind: "game", label: "الألعاب" }
    ]
      .map(function (k) {
        k.apps = APPS.filter(function (a) {
          return (a.kind || "app") === k.kind;
        });
        return k;
      })
      .filter(function (k) {
        return k.apps.length;
      });
  }

  /* Two clear sections above the cards: apps and games. The cards themselves
     are the same rows either way. */
  function appsSection() {
    var kinds = tabKinds();
    if (!kinds.length) return "";

    var head = [
      '  <section class="section" id="apps">',
      '    <div class="wrap">',
      '      <div class="section-head">',
      "        <h2>التطبيقات والألعاب</h2>",
      "        <p>اختار القسم، وكل تطبيق أو لعبة ليها صفحتها.</p>",
      "      </div>"
    ];

    var body;
    if (kinds.length === 1) {
      body = ['      <div class="app-list">' + kinds[0].apps.map(appRow).join("\n") + "</div>"];
    } else {
      body = [
        '      <div class="tabs" role="tablist" aria-label="التطبيقات والألعاب">',
        kinds
          .map(function (k, i) {
            return (
              '        <button class="tab' + (i === 0 ? " is-active" : "") + '" type="button" role="tab" aria-selected="' + (i === 0 ? "true" : "false") + '" data-kind="' + k.kind + '">' +
              "<span>" + esc(k.label) + "</span>" +
              '<span class="tab-count">' + k.apps.length + "</span>" +
              "</button>"
            );
          })
          .join("\n"),
        "      </div>"
      ].concat(
        kinds.map(function (k, i) {
          return (
            '      <div class="app-list app-panel" role="tabpanel" data-kind="' + k.kind + '"' + (i === 0 ? "" : " hidden") + ">\n" +
            k.apps.map(appRow).join("\n") +
            "\n      </div>"
          );
        })
      );
    }

    return head.concat(body).concat(["    </div>", "  </section>"]).join("\n");
  }

  function home() {
    var chips = SITE.chips
      .map(function (c) {
        return '<li class="chip">' + esc(c) + "</li>";
      })
      .join("");

    return [
      "<main>",
      '  <section class="hero">',
      '    <div class="wrap">',
      '      <img class="hero-mark" src="assets/img/logo.png" alt="">',
      "      <h1>" + esc(SITE.name) + "</h1>",
      '      <p class="hero-lead">' + esc(SITE.heroLead) + "</p>",
      '      <ul class="chips">' + chips + "</ul>",
      '      <div class="hero-actions">',
      '        <a class="btn btn-primary" href="#apps">تصفّح التطبيقات' + ICON.down + "</a>",
      "      </div>",
      "    </div>",
      "  </section>",
      appsSection(),
      '  <section class="section" id="about">',
      '    <div class="wrap">',
      '      <div class="section-head">',
      "        <h2>عن الموقع</h2>",
      "      </div>",
      '      <p class="app-desc">' + esc(SITE.about) + "</p>",
      "    </div>",
      "  </section>",
      "</main>"
    ].join("\n");
  }

  /* ---------- app page ---------------------------------------------------- */

  function specs(app) {
    var rows = app.specs || [
      ["المنصة", app.platform],
      ["الصيغة", app.format],
      ["الإصدار", app.version],
      ["الحجم", app.sizeLabel]
    ].filter(function (r) {
      return r[1];
    });
    return (
      '<dl class="specs">' +
      rows
        .map(function (r) {
          return '<div class="spec"><dt>' + esc(r[0]) + "</dt><dd>" + esc(r[1]) + "</dd></div>";
        })
        .join("") +
      "</dl>"
    );
  }

  function gallery(app) {
    if (!app.screenshots || !app.screenshots.length) return "";
    var wide = app.screenshots.some(function (shot) {
      return shot.wide;
    });
    return [
      '<section class="section" id="screenshots">',
      '  <div class="wrap">',
      '    <div class="section-head">',
      "      <h2>" + (app.kind === "game" ? "لقطات من اللعبة" : "لقطات من التطبيق") + "</h2>",
      "    </div>",
      '    <div class="shots' + (wide ? " shots-landscape" : "") + '">' +
        app.screenshots
          .map(function (shot) {
            return phoneShot(shot, app);
          })
          .join("\n") +
        "</div>",
      "  </div>",
      "</section>"
    ].join("\n");
  }

  /* Developer accounts: the real TikTok accounts behind the app. Only apps
     that list them in data.js get this section, so the other pages stay as
     they are until they do too. */
  function devAccounts(app) {
    if (!app.accounts || !app.accounts.length) return "";
    return [
      '<section class="section" id="accounts">',
      '  <div class="wrap">',
      '    <div class="section-head">',
      "      <h2>حسابات المطور</h2>",
      "      <p>التطبيق ده من Khaterapps، ودي الحسابات الرسمية اللي بننشر عليها.</p>",
      "    </div>",
      '    <div class="accounts">' +
        app.accounts
          .map(function (acc) {
            return [
              '<a class="account" href="' + esc(acc.url) + '" target="_blank" rel="noopener">',
              '  <img class="account-avatar" src="' + esc(acc.avatar) + '" alt="صورة حساب ' + esc(acc.name) + '">',
              '  <span class="account-text">',
              '    <span class="account-name">' + esc(acc.name) + "</span>",
              '    <span class="account-handle">@' + esc(acc.handle) + "</span>",
              "  </span>",
              '  <span class="account-arrow">' + ICON.external + "</span>",
              "</a>"
            ].join("\n");
          })
          .join("\n") +
        "</div>",
      "  </div>",
      "</section>"
    ].join("\n");
  }

  function feedback(app) {
    /* The Tally form has one hidden field, named «الصفحة». Passing it in the
       embed URL records which app page a response came from. */
    var src =
      "https://tally.so/embed/" +
      TALLY_FORM_ID +
      "?" +
      TALLY_EMBED_QUERY +
      "&" +
      encodeURIComponent("الصفحة") +
      "=" +
      encodeURIComponent(app.id);

    return [
      '<section class="feedback" id="feedback">',
      '  <div class="wrap">',
      '    <div class="feedback-card">',
      '      <div class="feedback-head">',
      "        <h2>" + (app.kind === "game" ? "عندك ملاحظة على اللعبة؟" : "عندك ملاحظة على التطبيق؟") + "</h2>",
      '        <p>' + ICON.mail + "<span>اكتبها هنا، الرسالة بتوصل للمطوّر على طول.</span></p>",
      "      </div>",
      '      <div class="feedback-embed">',
      '        <iframe class="tally-embed" data-tally-src="' + esc(src) + '" loading="lazy" width="100%" height="447" frameborder="0" marginheight="0" marginwidth="0" title="' + esc("نموذج ملاحظات " + app.name) + '"></iframe>',
      '        <div class="feedback-done" hidden>',
      '          <span class="done-icon">' + ICON.check + "</span>",
      "          <h3>وصلتنا ملاحظتك</h3>",
      "          <p>شكرًا، الرسالة وصلت للمطوّر على طول.</p>",
      "        </div>",
      "      </div>",
      "    </div>",
      "  </div>",
      "</section>"
    ].join("\n");
  }

  function downloadButton(item) {
    var cls = "btn dl-btn " + (item.primary ? "btn-primary" : "btn-ghost");
    return [
      '<a class="' + cls + '" href="' + esc(item.url) + '"' + (item.download ? " download" : "") + (item.external ? ' target="_blank"' : "") + ' rel="noopener">',
      '  <span class="dl-logo">' + (ICON[item.icon] || ICON.download) + "</span>",
      '  <span class="dl-label">',
      '    <span class="dl-title">' + esc(item.title) + "</span>",
      '    <span class="dl-sub">' + esc(item.sub) + "</span>",
      "  </span>",
      "</a>"
    ].join("\n");
  }

  function downloads(app) {
    return (app.actions || app.downloads || []).map(downloadButton).join("\n");
  }

  /* An app whose APK is not published yet gets no button at all — a button
     that goes nowhere is worse than none. This panel takes its place until
     the app entry gets a downloads list. */
  function downloadBlock(app) {
    var list = app.actions || app.downloads;
    if (list && list.length) {
      return [
        '          <div class="download download-stack">',
        '            <div class="download-list">' + downloads(app) + "</div>",
        '            <p class="download-note">' + esc(app.downloadNote) + "</p>",
        "          </div>"
      ].join("\n");
    }

    return [
      '          <div class="download download-stack">',
      '            <div class="soon">',
      '              <span class="soon-badge">' + esc(app.status || "قريب") + "</span>",
      '              <p class="soon-title">' + esc(app.soonTitle || "التحميل لسه مش جاهز") + "</p>",
      '              <p class="soon-sub">' + esc(app.soonNote || "") + "</p>",
      "            </div>",
      "          </div>"
    ].join("\n");
  }

  /* A quiet line under the download block: for an app whose APK is not out
     yet but whose browser version already runs. */
  function extraLink(app) {
    var link = app.smallLink;
    if (!link) return "";
    return '\n          <p class="small-link"><a href="' + esc(link.url) + '" target="_blank" rel="noopener">' + esc(link.label) + "</a></p>";
  }

  function appNote(app) {
    var text = app.installNote || app.note;
    if (!text) return "";
    return '          <div class="note">' + ICON.info + "<span>" + esc(text) + "</span></div>";
  }

  function appPage(app) {
    return [
      "<main>",
      '  <section class="app-hero">',
      '    <div class="wrap">',
      '      <a class="back-link" href="index.html#apps">' + ICON.back + "<span>" + (app.kind === "game" ? "كل التطبيقات والألعاب" : "كل التطبيقات") + "</span></a>",
      '      <div class="app-top">',
      '        <div class="app-info">',
      '          <div class="app-head">',
      '            <img src="' + esc(app.icon) + '" alt="أيقونة ' + esc(app.name) + '">',
      "            <div>",
      "              <h1>" + esc(app.name) + "</h1>",
      '              <p class="tagline">' + esc(app.tagline) + "</p>",
      "            </div>",
      "          </div>",
      '          <p class="app-desc">' + esc(app.description) + "</p>",
      specs(app),
      downloadBlock(app) + extraLink(app),
      appNote(app),
      "        </div>",
      "      </div>",
      "    </div>",
      "  </section>",
      gallery(app),
      devAccounts(app),
      feedback(app),
      "</main>"
    ].join("\n");
  }

  function notFound() {
    return [
      "<main>",
      '  <section class="hero">',
      '    <div class="wrap">',
      "      <h1>الصفحة مش موجودة</h1>",
      '      <p class="hero-lead">التطبيق اللي بتدور عليه مش هنا.</p>',
      '      <div class="hero-actions"><a class="btn btn-primary" href="index.html">رجوع للرئيسية</a></div>',
      "    </div>",
      "  </section>",
      "</main>"
    ].join("\n");
  }

  /* ---------- behaviour --------------------------------------------------- */

  function wireTabs() {
    var tabs = document.querySelectorAll(".tab");
    var panels = document.querySelectorAll(".app-panel");
    if (!tabs.length || !panels.length) return;

    function select(kind) {
      Array.prototype.forEach.call(tabs, function (tab) {
        var on = tab.getAttribute("data-kind") === kind;
        tab.setAttribute("aria-selected", on ? "true" : "false");
        tab.classList.toggle("is-active", on);
      });
      Array.prototype.forEach.call(panels, function (panel) {
        panel.hidden = panel.getAttribute("data-kind") !== kind;
      });
    }

    Array.prototype.forEach.call(tabs, function (tab, index) {
      tab.addEventListener("click", function () {
        select(tab.getAttribute("data-kind"));
      });
      tab.addEventListener("keydown", function (event) {
        if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
        event.preventDefault();
        var step = event.key === "ArrowRight" ? 1 : -1;
        var next = tabs[(index + step + tabs.length) % tabs.length];
        next.focus();
        select(next.getAttribute("data-kind"));
      });
    });
  }

  function loadTally() {
    var frames = document.querySelectorAll("iframe[data-tally-src]");
    if (!frames.length) return;

    function activate() {
      if (window.Tally && typeof window.Tally.loadEmbeds === "function") {
        window.Tally.loadEmbeds();
        return;
      }
      /* Fallback: point the iframes at their source ourselves. */
      Array.prototype.forEach.call(frames, function (frame) {
        if (!frame.getAttribute("src")) frame.src = frame.getAttribute("data-tally-src");
      });
    }

    if (window.Tally) {
      activate();
      return;
    }

    var script = document.createElement("script");
    script.src = "https://tally.so/widgets/embed.js";
    script.async = true;
    script.onload = activate;
    script.onerror = activate;
    document.body.appendChild(script);
  }

  /* Tally posts Tally.FormSubmitted to the page after a successful send, so
     the card can show its own Arabic confirmation instead of Tally's. */
  function wireThanks() {
    var embed = document.querySelector(".feedback-embed");
    var done = document.querySelector(".feedback-done");
    if (!embed || !done) return;

    window.addEventListener("message", function (event) {
      if (event.origin !== "https://tally.so") return;
      if (typeof event.data !== "string" || event.data.indexOf("Tally.FormSubmitted") === -1) return;
      embed.classList.add("is-sent");
      done.hidden = false;
      done.focus();
    });
  }

  function init() {
    var root = document.getElementById("root");
    if (!root) return;

    var page = document.body.getAttribute("data-page");

    if (page === "app") {
      var app = appById(document.body.getAttribute("data-app"));
      if (!app) {
        root.innerHTML = header() + notFound() + footer();
        return;
      }
      document.title = app.name + " — " + SITE.name;
      root.innerHTML = header() + appPage(app) + footer();
      loadTally();
      wireThanks();
      return;
    }

    root.innerHTML = header() + home() + footer();
    wireTabs();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
