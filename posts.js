// TMDB Posts Module
// Scrapes TMDB website for movie/TV listings

var BASE_URL = "https://www.themoviedb.org";

var headers = {
    "User-Agent": "Mozilla/5.0 (Linux; Android 10; K) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Mobile Safari/537.36",
    "Accept": "text/html,application/xhtml+xml",
    "Accept-Language": "en-US,en;q=0.9"
};

function getPosts(filter, page) {
    console.log("TMDB getPosts:", filter, "page:", page);

    try {
        var url = BASE_URL + "/" + filter;
        if (page > 1) {
            url = url + "?page=" + page;
        }

        var response = axios.get(url, { headers: headers });
        var $ = cheerio.load(response.data);
        var posts = [];

        // Parse movie/TV cards
        $(".card.style_1, .card, .movie, .show").each(function () {
            var el = $(this);
            var linkEl = el.find("a").first();
            var imgEl = el.find("img").first();
            var titleEl = el.find("h2, .title, a").first();

            var link = linkEl.attr("href") || "";
            if (link && link.indexOf("/") === 0) {
                link = BASE_URL + link;
            }

            var title = titleEl.text().trim();
            var thumbnail = imgEl.attr("src") || imgEl.attr("data-src") || "";
            if (thumbnail && thumbnail.indexOf("//") === 0) {
                thumbnail = "https:" + thumbnail;
            }

            if (link && title && (link.indexOf("/movie/") !== -1 || link.indexOf("/tv/") !== -1)) {
                posts.push({
                    title: title,
                    link: link,
                    thumbnail: thumbnail
                });
            }
        });

        // Alternative parsing for different page layouts
        if (posts.length === 0) {
            $("a[href*='/movie/'], a[href*='/tv/']").each(function () {
                var el = $(this);
                var href = el.attr("href") || "";
                var title = el.text().trim() || el.attr("title") || "";
                var img = el.find("img").first();
                var thumbnail = img.attr("src") || "";

                if (href.indexOf("/movie/") !== -1 || href.indexOf("/tv/") !== -1) {
                    if (href.indexOf("/") === 0) {
                        href = BASE_URL + href;
                    }
                    if (title.length > 2) {
                        posts.push({
                            title: title,
                            link: href,
                            thumbnail: thumbnail
                        });
                    }
                }
            });
        }

        // Remove duplicates
        var seen = {};
        var uniquePosts = [];
        for (var i = 0; i < posts.length; i++) {
            if (!seen[posts[i].link]) {
                seen[posts[i].link] = true;
                uniquePosts.push(posts[i]);
            }
        }

        console.log("Found", uniquePosts.length, "posts");
        return uniquePosts;

    } catch (err) {
        console.error("getPosts error:", err);
        return [];
    }
}

function getSearchPosts(query, page) {
    console.log("TMDB search:", query, "page:", page);

    try {
        var url = BASE_URL + "/search?query=" + encodeURIComponent(query);
        if (page > 1) {
            url = url + "&page=" + page;
        }

        var response = axios.get(url, { headers: headers });
        var $ = cheerio.load(response.data);
        var posts = [];

        // Parse search results
        $(".card, .search_results .result, article").each(function () {
            var el = $(this);
            var linkEl = el.find("a").first();
            var imgEl = el.find("img").first();
            var titleEl = el.find("h2, .title, a").first();

            var link = linkEl.attr("href") || "";
            if (link && link.indexOf("/") === 0) {
                link = BASE_URL + link;
            }

            var title = titleEl.text().trim();
            var thumbnail = imgEl.attr("src") || "";

            if (link && title && (link.indexOf("/movie/") !== -1 || link.indexOf("/tv/") !== -1)) {
                posts.push({
                    title: title,
                    link: link,
                    thumbnail: thumbnail
                });
            }
        });

        console.log("Search found", posts.length, "results");
        return posts;

    } catch (err) {
        console.error("getSearchPosts error:", err);
        return [];
    }
}
