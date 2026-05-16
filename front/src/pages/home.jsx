import "./Home.css";
import { useEffect } from "react";

function Home() {
  useEffect(() => {
    const reveals = document.querySelectorAll(".reveal");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("active");
          }
        });
      },
      { threshold: 0.2 }
    );

    reveals.forEach((el) => observer.observe(el));
  }, []);

  return (
    <main className="home">

      <section className="hero-section">
        <div className="hero-title">
          მოგესალმებით მზიურის მათემატიკური ინტერნეტ-შეჯიბრის გვერდზე
        </div>

        <div className="hero-content">
          <div className="hero-image"></div>

          <div className="hero-text">
            <h2>მზიურის მათემატიკური კონკურსი</h2>
            <p>
              ეს არის მოსწავლეებისთვის შექმნილი ონლაინ მათემატიკური პლატფორმა,
              სადაც შეძლებთ ტურებში მონაწილეობას, შედეგების ნახვას და განვითარებას.
            </p>
          </div>
        </div>
      </section>

      <section className="news-section reveal">
        <div className="news-left">
          <h2>სიახლეები</h2>

          <div className="news-card">
            <h3>მიმდინარეობს ინტერნეტ-შეჯიბრის მე-7 ტური</h3>
            <p>გამოქვეყნებულია მესამე ტურის შედეგები...</p>
            <button>ვრცლად...</button>
          </div>
        </div>

        <div className="news-right">
          <h2>შემოგვიერთდით</h2>

          <div className="side-box">Facebook გვერდი</div>
          <div className="side-box">MZIURI ბანერი</div>
        </div>
      </section>

      <footer className="footer reveal">
        <div className="footer-col">
          <h2>MZIURI</h2>
          <p>საინფორმაციო ტექნოლოგიების ცენტრი</p>
          <p>დაარსდა 1987 წელს</p>
        </div>

        <div className="footer-col">
          <h3>მთავარი</h3>
          <p>ზოგადი ინფორმაცია</p>
          <p>ისტორია</p>
          <p>სასკოლო პროექტები</p>
        </div>

        <div className="footer-col">
          <h3>კონტაქტი</h3>
          <p>mziuri.ge</p>
          <p>ინტერნეტ შეჯიბრი</p>
          <p>იმეილი</p>
        </div>
      </footer>

    </main>
  );
}

export default Home;