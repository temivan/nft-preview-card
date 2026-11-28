import avatarSrc from "../assets/images/image-avatar.png";
import equilibriumSrc from "../assets/images/image-equilibrium.jpg";
import clockIcon from "../assets/images/icon-clock.svg";
import ethereumIcon from "../assets/images/icon-ethereum.svg";
import viewIcon from "../assets/images/icon-view.svg";

export function NftCard() {
  return (
    <article>
      <div>
        <img
          src={equilibriumSrc}
          alt="A translucent glass cube glowing pink and red against a deep blue background"
          width={604}
          height={604}
        />
        <a href="#view-equilibrium-3429">
          <img src={viewIcon} alt="" width={48} height={48} />
          <span className="sr-only">View Equilibrium #3429</span>
        </a>
      </div>
      <h1>
        <a href="#equilibrium-3429">Equilibrium #3429</a>
      </h1>
      <p>Our Equilibrium collection promotes balance and calm.</p>
      <p>
        <img src={ethereumIcon} alt="" width={11} height={18} />
        0.041 ETH
      </p>
      <p>
        <img src={clockIcon} alt="" width={17} height={17} />3 days left
      </p>
      <div>
        <img src={avatarSrc} alt="" width={33} height={33} />
        <p>
          Creation of <a href="#jules-wyvern">Jules Wyvern</a>
        </p>
      </div>
    </article>
  );
}
