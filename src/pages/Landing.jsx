export const Landing = () => {
  return (
    <div>

      <div className="w-full h-[100vh] bg-[url('/src/assets/backgrounds/ninja.jpg')] bg-cover bg-center">
        <div className="w-full h-full flex justify-center items-start bg-[#000000]/50">
          <div className="w-[100%] h-[37vh] flex flex-col justify-end items-center gap-5">
            <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl text-white">GAMERS HUB</h1>
            <h3 className="text-base sm:text-lg md:text-xl lg:text-2xl text-white text-center">A WEBSITE TRUELY BUILT FOR GAMERS</h3>
          </div>
        </div>
      </div>

      <div className="w-full h-[100vh] bg-[url('/src/assets/backgrounds/ninja2.jpg')] bg-cover bg-center">
        <div className="w-full h-full flex justify-center items-center bg-[#000000]/50">
          <div className="w-[90%] h-[60%] flex justify-between items-center">

            <div className="w-[40%] h-[100%] flex flex-col justify-center items-start">
              <h2 className="text-4xl sm:text-5xl md:text-6xl text-white">Discover the Future of Gaming</h2>
              <p className="text-1xl sm:text-2xl text-white">Join us on a journey to change the perspective of Gaming.</p>
            </div>

            <div className="flex justify-between w-[60%] h-[70%]">
              <div className="w-[30%] h-full rounded-[13px] bg-[url('src/assets/thumbnails/sekiro.png')] bg-cover bg-center transition-transform duration-500 hover:scale-105">
                <div className="w-full h-full bg-[#000000]/50 duration-500 hover:bg-[#000000]/0"></div>
              </div>

              <div className="w-[30%] h-full rounded-[13px] bg-[url('src/assets/thumbnails/gta5.png')] bg-cover bg-center transition-transform duration-500 hover:scale-105">
                <div className="w-full h-full bg-[#000000]/50 duration-500 hover:bg-[#000000]/0"></div>
              </div>

              <div className="w-[30%] h-full bg-[url('src/assets/thumbnails/tsushima.png')] bg-cover bg-center rounded-[13px] transition-transform duration-500 hover:scale-105">
                <div className=" w-full h-full bg-[#000000]/50 duration-500 hover:bg-[#000000]/0"></div>
              </div>
            </div>

          </div>
        </div>
      </div>

    </div>
  );
};