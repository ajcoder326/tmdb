// TMDB Catalog Module
// Returns categories for browsing

function getCatalogItems() {
    return [
        { title: "Trending Today", filter: "trending/all/day" },
        { title: "Trending This Week", filter: "trending/all/week" },
        { title: "Popular Movies", filter: "movie" },
        { title: "Popular TV Shows", filter: "tv" },
        { title: "Top Rated Movies", filter: "movie/top-rated" },
        { title: "Top Rated TV", filter: "tv/top-rated" },
        { title: "Now Playing", filter: "movie/now-playing" },
        { title: "Upcoming Movies", filter: "movie/upcoming" }
    ];
}

function getGenres() {
    return [
        { title: "Action", filter: "genre/28/movie" },
        { title: "Comedy", filter: "genre/35/movie" },
        { title: "Drama", filter: "genre/18/movie" },
        { title: "Horror", filter: "genre/27/movie" },
        { title: "Romance", filter: "genre/10749/movie" },
        { title: "Thriller", filter: "genre/53/movie" },
        { title: "Sci-Fi", filter: "genre/878/movie" },
        { title: "Animation", filter: "genre/16/movie" },
        { title: "Documentary", filter: "genre/99/movie" },
        { title: "Fantasy", filter: "genre/14/movie" }
    ];
}
