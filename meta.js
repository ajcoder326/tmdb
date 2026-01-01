// TMDB Meta Module
// Extracts movie/TV show metadata from TMDB pages

var BASE_URL = "https://www.themoviedb.org";

var headers = {
    "User-Agent": "Mozilla/5.0 (Linux; Android 10; K) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Mobile Safari/537.36",
    "Accept": "text/html,application/xhtml+xml",
    "Accept-Language": "en-US,en;q=0.9"
};

function getMetaData(link) {
    console.log("TMDB getMetaData:", link);

    try {
        var response = axios.get(link, { headers: headers });
        var $ = cheerio.load(response.data);

        // Extract TMDB ID from URL
        var tmdbId = extractTmdbId(link);
        var contentType = link.indexOf("/tv/") !== -1 ? "series" : "movie";
        console.log("TMDB ID:", tmdbId, "Type:", contentType);

        // Extract title
        var title = $("h2 a, .title h2, h1").first().text().trim();
        if (!title) {
            title = $("title").text().split(" — ")[0].trim();
        }
        console.log("Title:", title);

        // Extract poster
        var poster = "";
        $(".poster img, .image_content img, img.poster").each(function () {
            var src = $(this).attr("src") || $(this).attr("data-src") || "";
            if (src) {
                if (src.indexOf("//") === 0) src = "https:" + src;
                poster = src;
                return false;
            }
        });

        // Extract description
        var description = $(".overview p, .overview, [class*='overview']").first().text().trim();

        // Extract rating
        var rating = $(".user_score_chart, .percent, [class*='score']").first().text().trim();

        // Extract genres
        var genres = [];
        $(".genres a, [class*='genre'] a").each(function () {
            genres.push($(this).text().trim());
        });

        // Build link list with streaming servers
        var linkList = [];
        var streamGroup = {
            title: "Streaming Servers",
            links: buildStreamingLinks(tmdbId, contentType)
        };
        linkList.push(streamGroup);

        // For TV shows, extract seasons
        if (contentType === "series") {
            var seasons = [];
            $(".season_wrapper, [class*='season']").each(function () {
                var seasonEl = $(this);
                var seasonTitle = seasonEl.find("h2, .title").text().trim();
                var seasonNum = seasonTitle.match(/Season\s*(\d+)/i);
                if (seasonNum) {
                    seasons.push({
                        title: seasonTitle,
                        number: parseInt(seasonNum[1])
                    });
                }
            });

            if (seasons.length > 0) {
                console.log("Found", seasons.length, "seasons");
            }
        }

        return {
            title: title,
            poster: poster,
            description: description,
            type: contentType,
            rating: rating,
            genres: genres.join(", "),
            tmdbId: tmdbId,
            linkList: linkList
        };

    } catch (err) {
        console.error("getMetaData error:", err);
        return null;
    }
}

function extractTmdbId(url) {
    // Extract ID from URLs like /movie/123-title or /tv/456-title
    var match = url.match(/\/(movie|tv)\/(\d+)/);
    if (match) {
        return match[2];
    }
    return null;
}

function buildStreamingLinks(tmdbId, contentType) {
    if (!tmdbId) return [];

    var links = [];
    var type = contentType === "series" ? "tv" : "movie";

    // Add all streaming servers
    links.push({
        title: "VidSrc (Recommended)",
        link: "https://vidsrc.cc/v3/embed/" + type + "/" + tmdbId,
        quality: "HD",
        tmdbId: tmdbId,
        mediaType: type
    });

    links.push({
        title: "MoviesAPI",
        link: "https://moviesapi.club/" + type + "/" + tmdbId,
        quality: "HD",
        tmdbId: tmdbId,
        mediaType: type
    });

    links.push({
        title: "VidSrc.me",
        link: "https://vidsrc.me/embed/" + type + "?tmdb=" + tmdbId,
        quality: "HD",
        tmdbId: tmdbId,
        mediaType: type
    });

    links.push({
        title: "Videasy",
        link: "https://player.videasy.net/" + type + "/" + tmdbId,
        quality: "HD",
        tmdbId: tmdbId,
        mediaType: type
    });

    links.push({
        title: "VidSrc.su",
        link: "https://vidsrc.su/embed/" + type + "/" + tmdbId,
        quality: "HD",
        tmdbId: tmdbId,
        mediaType: type
    });

    links.push({
        title: "VidLink",
        link: "https://vidlink.pro/" + type + "/" + tmdbId,
        quality: "HD",
        tmdbId: tmdbId,
        mediaType: type
    });

    return links;
}
