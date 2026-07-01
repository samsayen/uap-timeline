/* ============================================================
   Wikipedia REST API client
   Fetches live article summaries for the detail modal.
   CORS-enabled public endpoint; cached in sessionStorage;
   fails gracefully when offline or the title is missing.
   ============================================================ */

window.WikiClient = (function () {
  var ENDPOINT = "https://en.wikipedia.org/api/rest_v1/page/summary/";
  var CACHE_PREFIX = "wiki-summary:";

  function cacheGet(title) {
    try {
      var raw = sessionStorage.getItem(CACHE_PREFIX + title);
      return raw ? JSON.parse(raw) : null;
    } catch (e) {
      return null;
    }
  }

  function cacheSet(title, data) {
    try {
      sessionStorage.setItem(CACHE_PREFIX + title, JSON.stringify(data));
    } catch (e) {
      /* storage full or unavailable — caching is optional */
    }
  }

  /**
   * Fetch the summary for a Wikipedia article title.
   * Resolves to { title, extract, thumbnail, pageUrl } or rejects.
   */
  function getSummary(title) {
    var cached = cacheGet(title);
    if (cached) return Promise.resolve(cached);

    // Titles in the dataset may already be percent-encoded (e.g. en dashes).
    var path = title.indexOf("%") !== -1 ? title : encodeURIComponent(title);

    return fetch(ENDPOINT + path)
      .then(function (res) {
        if (!res.ok) throw new Error("Wikipedia returned " + res.status);
        return res.json();
      })
      .then(function (json) {
        var data = {
          title: json.title,
          extract: json.extract,
          thumbnail: json.thumbnail ? json.thumbnail.source : null,
          pageUrl: (json.content_urls && json.content_urls.desktop)
            ? json.content_urls.desktop.page
            : "https://en.wikipedia.org/wiki/" + path
        };
        cacheSet(title, data);
        return data;
      });
  }

  return { getSummary: getSummary };
})();
