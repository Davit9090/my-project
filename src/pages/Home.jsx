import { useEffect, useState } from "react";
import { Featured as defaultFeatured, TrendingNow } from "../data/data";
import "./home.css";

import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import { Navigation } from "swiper/modules";

const Home = () => {
  const [featured, setFeatured] = useState(defaultFeatured);
  const [movies, setMovies] = useState([]);
  const [videoUrl, setVideoUrl] = useState("");

  useEffect(() => {
    const seenIds = JSON.parse(sessionStorage.getItem("seenIds") || "[]");

    const lastSeenMovies = seenIds
      .map((id) => TrendingNow.find((movie) => movie.Id === id))
      .filter(Boolean);
    const remainingMovies = TrendingNow.filter(
      (movie) => !seenIds.includes(movie.Id)
    );

    remainingMovies.sort((a, b) => new Date(b.Date) - new Date(a.Date));
    const finalMovies = [...lastSeenMovies, ...remainingMovies];
    setMovies(finalMovies.slice(0, 50));
    if (finalMovies.length > 0) {
      setFeatured(finalMovies[0]);
      setVideoUrl("");
    }
  }, []);

  const handleClickMovie = (movie) => {
    setFeatured(movie);
    setVideoUrl("");

    setTimeout(() => {
      setVideoUrl(movie.VideoUrl);
    }, 2000);

    const seenIds = JSON.parse(sessionStorage.getItem("seenIds") || "[]");
    const filteredIds = seenIds.filter((id) => id !== movie.Id);
    filteredIds.unshift(movie.Id);
    sessionStorage.setItem("seenIds", JSON.stringify(filteredIds));
  };

  return (
    <>
      {featured && (
        <section className="featured-section">
          <img
            src={featured.CoverImage}
            alt={featured.Title}
            style={{ display: videoUrl ? "none" : "block" }}
          />

          <div className="FeaturedDiv">
            <span>MOVIE</span>
            <h2>{featured.Title}</h2>
            <p>
              {featured.ReleaseYear} {featured.MpaRating}
            </p>
            <p>{featured.Description}</p>
            <button
              className="featured-button play-triangle"
              onClick={() => {
                const video = document.getElementById("featuredVideo");
                if (video) video.play();
                setVideoUrl(featured.VideoUrl);
              }}
            >
              Play
            </button>

            <button
              className="featured-button more-info"
              onClick={() => {
                alert(`${featured.Title}\n\n${featured.Description}`);
              }}
            >
              More Info
            </button>
          </div>
          {videoUrl && (
            <video
              id="featuredVideo"
              src={videoUrl}
              autoPlay
              muted
              loop
              className={`featured-video ${videoUrl ? "show" : ""}`}
              onLoadedData={(e) => {
                e.currentTarget.classList.add("show");
              }}
              style={{ width: "100%" }}
              onClick={(e) => {
                const video = e.currentTarget;
                if (video.paused) {
                  video.play();
                } else {
                  video.pause();
                }
              }}
            />
          )}
        </section>
      )}

      <section className="carousel-section">
        <Swiper
          modules={[Navigation]}
          navigation
          slidesPerView={8}
          spaceBetween={10}
          breakpoints={{
            320: { slidesPerView: 2, spaceBetween: 5 },
            480: { slidesPerView: 2, spaceBetween: 5 },
            768: { slidesPerView: 4, spaceBetween: 10 },
            1024: { slidesPerView: 6, spaceBetween: 10 },
            1280: { slidesPerView: 8, spaceBetween: 10 },
          }}
        >
          {movies.map((movie) => (
            <SwiperSlide key={movie.Id}>
              <img
                src={movie.CoverImage}
                alt={movie.Title}
                onClick={() => handleClickMovie(movie)}
              />
            </SwiperSlide>
          ))}
        </Swiper>
      </section>
    </>
  );
};

export default Home;
