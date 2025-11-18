import React, { useState, useEffect } from "react";
import { Film } from "lucide-react";
import MovieCard from "../components/MovieCard";
import VideoPlayer from "../components/VideoPlayer";
import LoadingSpinner from "../components/LoadingSpinner";
import { useAuth } from "../context/AuthContext";
import { api } from "../services/api";

const Home = () => {
  const [movies, setMovies] = useState([]);
  const [recommendations, setRecommendations] = useState([]);
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [loading, setLoading] = useState(true);
  const { isAuthenticated, token } = useAuth();

  useEffect(() => {
    fetchTrendingMovies();
    if (isAuthenticated) {
      fetchRecommendations();
    }
  }, [isAuthenticated]);

  const fetchTrendingMovies = async () => {
    setLoading(true);
    const data = await api.getTrendingMovies(20);
    setMovies(data);
    setLoading(false);
  };

  const fetchRecommendations = async () => {
    const data = await api.getRecommendations(token, 12);
    setRecommendations(data);
  };

  return (
    <div className="min-h-screen bg-gray-900">
      <main className="max-w-7xl mx-auto px-4 py-8">
        {/* Recommandations Section */}
        {isAuthenticated && recommendations.length > 0 && (
          <div className="mb-12">
            <div className="mb-6">
              <h2 className="text-2xl font-bold text-white mb-2">
                ✨ Recommandé pour vous
              </h2>
              <p className="text-gray-400">
                Basé sur votre historique et vos préférences
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {recommendations.map((movie) => (
                <MovieCard
                  key={movie._id || movie.videoId}
                  movie={movie}
                  onClick={setSelectedMovie}
                />
              ))}
            </div>
          </div>
        )}

        {/* Page Header */}
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-white mb-2">
            🔥 Films Tendances
          </h2>
          <p className="text-gray-400">
            Découvrez les meilleurs films de Nollywood
          </p>
        </div>

        {/* Content */}
        {loading ? (
          <LoadingSpinner message="Chargement des films..." />
        ) : movies.length === 0 ? (
          <div className="text-center py-20">
            <Film className="mx-auto text-gray-600 mb-4" size={80} />
            <p className="text-gray-400 text-xl font-semibold mb-2">
              Aucun film trouvé
            </p>
            <p className="text-gray-500 text-sm">
              Revenez plus tard pour découvrir du contenu
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {movies.map((movie) => (
              <MovieCard
                key={movie._id || movie.videoId}
                movie={movie}
                onClick={setSelectedMovie}
              />
            ))}
          </div>
        )}
      </main>

      {/* Video Player Modal */}
      {selectedMovie && (
        <VideoPlayer
          movie={selectedMovie}
          onClose={() => setSelectedMovie(null)}
        />
      )}
    </div>
  );
};

export default Home;
