import {Link} from "react-router-dom";
export default function Home({user}){return <>

<section className="hero">
<h2>Explore. Discover. Adventure.</h2>
<p>
        Discover exciting theme parks, water parks,
        wildlife parks, and national parks across
        the United States.
      </p>
<Link className="button" to={user ? "/explore" : "/login"}>
        Explore Parks
      </Link>
</section>

<section>
<h2>What Can You Explore?</h2>
<div className="park-grid">
<article className="park-card">
<h3>Water Parks</h3>
<img alt="Waterslide at waterpark. Photo by Anakin on Unsplash" src="./img/anakin-Oqm7-RhtxT8-unsplash.jpg" />
<p>
            Cool off with water slides, pools,
            lazy rivers, and other water attractions.
          </p>
</article>
<article className="park-card">
<h3>Wildlife Parks</h3>
<img alt="Wildlife park. Photo by Florentina Tilvic on Unsplash" src="./img/florentina-tilvic-mgLxxtnL2ik-unsplash.jpg" />
<p>
            Discover destinations where visitors
            can learn about animals and wildlife.
          </p>
</article>
<article className="park-card">
<h3>National Parks</h3>
<img alt="National Park picture. Photo by Rafael Peier on Unsplash" src="./img/rafael-peier-tRDtakQhmM4-unsplash.jpg" />
<p>
            Explore mountains, trails, wildlife,
            and some of America's most beautiful
            landscapes.
          </p>
</article>
<article className="park-card">
<h3>Theme Parks</h3>
<img alt="Roller coaster at a theme park. Photo by Matt Bowden on Unsplash" src="./img/matt-bowden-GZc4fnQsaWQ-unsplash(1).jpg" />
<p>
            Discover exciting rides, attractions,
            entertainment, and family experiences.
          </p>
</article>
</div>
</section>

</>}
