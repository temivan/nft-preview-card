import avatarSrc from "../assets/images/image-avatar.png";
import equilibriumSrc from "../assets/images/image-equilibrium.jpg";
import clockIcon from "../assets/images/icon-clock.svg";
import ethereumIcon from "../assets/images/icon-ethereum.svg";
import viewIcon from "../assets/images/icon-view.svg";

export function NftCard() {
  return (
    <article className="flex w-full max-w-87.5 flex-col gap-6 rounded-card bg-blue-900 p-6 shadow-card">
      <div className="relative">
        <img
          className="block aspect-square h-auto w-full rounded-lg object-cover"
          src={equilibriumSrc}
          alt="A translucent glass cube glowing pink and red against a deep blue background"
          width={604}
          height={604}
        />
        <a
          className="absolute inset-0 grid place-items-center rounded-lg bg-cyan-400/50 opacity-0 focus-ring transition-opacity duration-300 hover:opacity-100 focus-visible:opacity-100 motion-reduce:transition-none"
          href="#view-equilibrium-3429"
        >
          <img src={viewIcon} alt="" width={48} height={48} />
          <span className="sr-only">View Equilibrium #3429</span>
        </a>
      </div>
      <div className="flex flex-col gap-6">
        <div className="flex flex-col gap-4">
          <h1 className="text-preset-1 text-white">
            <a className="rounded-xs link-accent focus-ring" href="#equilibrium-3429">
              Equilibrium #3429
            </a>
          </h1>
          <p className="text-preset-2">Our Equilibrium collection promotes balance and calm.</p>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
          <p className="flex items-center gap-2 text-preset-3-semibold text-cyan-400">
            <img src={ethereumIcon} alt="" width={11} height={18} />
            0.041 ETH
          </p>
          <p className="flex items-center gap-2 text-preset-3">
            <img src={clockIcon} alt="" width={17} height={17} />3 days left
          </p>
        </div>
      </div>
      <div className="flex items-center gap-4 border-t border-blue-800 pt-6">
        <img
          className="size-8.25 shrink-0 rounded-full border border-white"
          src={avatarSrc}
          alt=""
          width={33}
          height={33}
        />
        <p className="text-preset-3">
          Creation of{" "}
          <a className="ml-1 rounded-xs link-accent text-white focus-ring" href="#jules-wyvern">
            Jules Wyvern
          </a>
        </p>
      </div>
    </article>
  );
}
