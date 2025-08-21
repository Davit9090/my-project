import { useEffect, useState } from "react";
import { TrendingNow } from "../data/data";
import "./home.css";


import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import { Navigation } from "swiper/modules";

const Genres = ({ genre }) => {
  const [featured, setFeatured] = useState(null);
  const [items, setItems] = useState([]);
  const [videoUrl, setVideoUrl] = useState("");

  useEffect(() => {
    const seenIds = JSON.parse(sessionStorage.getItem("seenIds") || "[]");
    const allItems = TrendingNow.filter((item) => item.Category === genre);

    const lastSeen = seenIds
      .map((id) => allItems.find((item) => item.Id === id))
      .filter(Boolean);

    const remaining = allItems.filter((item) => !seenIds.includes(item.Id));
    remaining.sort((a, b) => new Date(b.Date) - new Date(a.Date));

    const finalItems = [...lastSeen, ...remaining];
    setItems(finalItems);

    if (finalItems.length > 0) {
      setFeatured(finalItems[0]);
      setVideoUrl("");
    }
  }, [genre]);

  const handleClickItem = (item) => {
    setFeatured(item);
    setVideoUrl("");

    setTimeout(() => {
      setVideoUrl(item.VideoUrl);
    }, 2000);

    const seenIds = JSON.parse(sessionStorage.getItem("seenIds") || "[]");
    const filteredIds = seenIds.filter((id) => id !== item.Id);
    filteredIds.unshift(item.Id);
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
            <span>{genre.toUpperCase()}</span>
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
              onClick={() =>
                alert(`${featured.Title}\n\n${featured.Description}`)
              }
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
              onLoadedData={(e) => e.currentTarget.classList.add("show")}
              style={{ width: "100%" }}
              onClick={(e) => {
                const video = e.currentTarget;
                if (video.paused) video.play();
                else video.pause();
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
          {items.map((item) => (
            <SwiperSlide key={item.Id}>
              <img
                src={item.CoverImage}
                alt={item.Title}
                onClick={() => handleClickItem(item)}
              />
            </SwiperSlide>
          ))}
        </Swiper>
      </section>
    </>
  );
};

export default Genres;
