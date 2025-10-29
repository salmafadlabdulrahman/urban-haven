import Image from "next/image";
import styles from "./page.module.css";
import livingRoom from "../../public/livingroom4.jpg";
import "./styles/home.css";
import Header from "./components/Header";

export default function Home() {
  return (
    <section>
      <Header />
      <div className="hero-img-container">
        <Image
          src={livingRoom}
          alt="an image of buildings"
          fill
          className="hero-img"
        />
      </div>
    </section>
  );
}
