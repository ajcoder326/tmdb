// TMDB Stream Module
// Returns WebView iframe URLs for streaming servers

var headers = {
    "User-Agent": "Mozilla/5.0 (Linux; Android 10; K) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Mobile Safari/537.36"
};

function getStreams(link, type) {
    console.log("TMDB getStreams:", link, "type:", type);

    try {
        // Extract TMDB ID and media type from the link
        var tmdbId = null;
        var mediaType = "movie";
        var season = null;
        var episode = null;

        // Parse link for TMDB ID
        // Format: https://www.themoviedb.org/movie/123-title or /tv/456-title
        var match = link.match(/\/(movie|tv)\/(\d+)/);
        if (match) {
            mediaType = match[1];
            tmdbId = match[2];
        }

        // Check if link contains embedded info (from meta.js)
        if (link.indexOf("tmdbId=") !== -1) {
            var params = parseQueryString(link);
            tmdbId = params.tmdbId || tmdbId;
            mediaType = params.mediaType || mediaType;
            season = params.season;
            episode = params.episode;
        }

        if (!tmdbId) {
            console.error("Could not extract TMDB ID from:", link);
            return [];
        }

        console.log("Extracted - ID:", tmdbId, "Type:", mediaType, "S:", season, "E:", episode);

        var streams = [];

        if (mediaType === "tv" && season && episode) {
            // TV Show with season/episode
            streams = buildTvStreams(tmdbId, season, episode);
        } else if (mediaType === "tv") {
            // TV Show without episode - return first episode
            streams = buildTvStreams(tmdbId, 1, 1);
        } else {
            // Movie
            streams = buildMovieStreams(tmdbId);
        }

        console.log("Returning", streams.length, "streams");
        return streams;

    } catch (err) {
        console.error("getStreams error:", err);
        return [];
    }
}

function buildMovieStreams(tmdbId) {
    return [
        {
            server: "VidSrc (Recommended)",
            link: "https://vidsrc.cc/v3/embed/movie/" + tmdbId + "?autoPlay=false",
            type: "webview",
            quality: "HD"
        },
        {
            server: "MoviesAPI",
            link: "https://moviesapi.club/movie/" + tmdbId,
            type: "webview",
            quality: "HD"
        },
        {
            server: "VidSrc.me",
            link: "https://vidsrc.me/embed/movie?tmdb=" + tmdbId,
            type: "webview",
            quality: "HD"
        },
        {
            server: "Videasy",
            link: "https://player.videasy.net/movie/" + tmdbId,
            type: "webview",
            quality: "HD"
        },
        {
            server: "VidSrc.su",
            link: "https://vidsrc.su/embed/movie/" + tmdbId,
            type: "webview",
            quality: "HD"
        },
        {
            server: "VidLink",
            link: "https://vidlink.pro/movie/" + tmdbId + "?autoplay=false",
            type: "webview",
            quality: "HD"
        }
    ];
}

function buildTvStreams(tmdbId, season, episode) {
    var s = season || 1;
    var e = episode || 1;

    return [
        {
            server: "VidSrc (Recommended)",
            link: "https://vidsrc.cc/v3/embed/tv/" + tmdbId + "/" + s + "/" + e + "?autoPlay=false",
            type: "webview",
            quality: "HD"
        },
        {
            server: "MoviesAPI",
            link: "https://moviesapi.club/tv/" + tmdbId + "-" + s + "-" + e,
            type: "webview",
            quality: "HD"
        },
        {
            server: "VidSrc.me",
            link: "https://vidsrc.me/embed/tv?tmdb=" + tmdbId + "&season=" + s + "&episode=" + e,
            type: "webview",
            quality: "HD"
        },
        {
            server: "Videasy",
            link: "https://player.videasy.net/tv/" + tmdbId + "/" + s + "/" + e + "?nextEpisode=true&episodeSelector=true",
            type: "webview",
            quality: "HD"
        },
        {
            server: "VidSrc.su",
            link: "https://vidsrc.su/embed/tv/" + tmdbId + "/" + s + "/" + e,
            type: "webview",
            quality: "HD"
        },
        {
            server: "VidLink",
            link: "https://vidlink.pro/tv/" + tmdbId + "/" + s + "/" + e + "?autoplay=false",
            type: "webview",
            quality: "HD"
        }
    ];
}

function parseQueryString(url) {
    var result = {};
    var queryString = url.split("?")[1] || "";
    var params = queryString.split("&");
    for (var i = 0; i < params.length; i++) {
        var pair = params[i].split("=");
        if (pair.length === 2) {
            result[pair[0]] = decodeURIComponent(pair[1]);
        }
    }
    return result;
}
