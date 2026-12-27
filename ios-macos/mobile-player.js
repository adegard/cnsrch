            if (details.vote_average) {
                meta.push(`⭐ TMDB ${details.vote_average.toFixed(1)}/10`);
            }
            // Fetch IMDb rating
            const imdbId = getImdbId(details);
            if (imdbId) {
                fetch(`https://www.omdbapi.com/?i=${imdbId}&apikey=trilogy`)
                    .then(r => r.json())
                    .then(d => {
                        if (d && d.imdbRating && d.imdbRating !== 'N/A') {
                            const imdbMeta = document.getElementById('mobile-player-meta');
                            if (imdbMeta) imdbMeta.textContent += ` • 🎬 IMDb ${d.imdbRating}/10`;
                        }
                    }).catch(() => {});
            }