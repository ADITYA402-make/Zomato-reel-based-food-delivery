import { useEffect, useRef , useState} from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import burgerReel from "../../../../videos/istockphoto-2260072430-640_adpp_is.mp4";
import foodReel from "../../../../videos/istockphoto-2240821746-640_adpp_is.mp4";
import "./Reels.css";



const Home = () => {
  const [videos, setvideos] = useState([])
  
  const videoRefs = useRef({});

  useEffect(() => {
    if (videos.length === 0) return;
    const videoElements = Object.values(videoRefs.current).filter(Boolean);
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const video = entry.target;
          if (entry.isIntersecting) {
            video.play()
            .catch((error) => {
              console.error("Unable to play food reel video.", error);
            });
          } else {
            video.pause();
          }
        });
      },
      { threshold: 0.65 },
    );

    videoElements.forEach((video) => observer.observe(video));
    return () => observer.disconnect();
  }, [videos]);

  useEffect(() => {
    axios.get("http://localhost:3000/api/food", { withCredentials: true })
      .then((response) => {
        setvideos(response.data.foods);
      })
      .catch((error) => {
        if (error.response && error.response.status === 401) {
          console.error("Unauthorized: please log in first.");
        } else {
          console.error("Unable to load food reels.", error.message);
        }
      });
  }, []);
  return (
    <main className="reels-page" aria-label="Food reels">
      <header className="reels-header">
        <Link className="reels-brand" to="/" aria-label="Zomato home">
          zomato<span>.</span>
        </Link>
        <Link className="reels-login" to="/user/login">
          Log in
        </Link>
      </header>

      <div className="reels-feed">
        {videos.map((reel) => (
          <article className="food-reel" key={reel._id}>
            <video
              ref={(el) => {
                videoRefs.current[reel._id] = el;
              }}
              className="reel-video"
              src={reel.video}
              muted
              loop
              playsInline
              preload="metadata"
              aria-label={`${reel.name} food reel`}
            />
            <div className="reel-shade" aria-hidden="true" />
            <div className="reel-content">
              <h1 className="reel-restaurant">{reel.name}</h1>
              <p className="reel-description">{reel.description}</p>
              <Link
                className="reel-store-button"
                to={`/food-partner/${typeof reel.foodPartner === 'object' ? reel.foodPartner?._id : reel.foodPartner}`}
              >
                Visit store <span aria-hidden="true">↗</span>
              </Link>
            </div>
            
          </article>
        ))}
      </div>
    </main>
  );
};

export default Home;
