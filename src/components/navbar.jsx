import { Link } from "react-router-dom";

export const Navbar = () => (
  <div className="fixed top-5 left-1/2 -translate-x-1/2 w-[95%] max-w-8xl h-16 flex justify-center items-center rounded-[10px] bg-[#000000]/30 backdrop-blur-[5px] px-4">

    <div className="w-4/5 flex items-center justify-between">

      <Link to="/" className="flex items-center gap-3 group">
          <svg className="w-[40px] md:w-[50px] h-[36px] md:h-[55px] fill-current text-white  duration-500 group-hover:text-[#A3A3A3]" viewBox="0 0 50 55">
          <path d="M25 0C25.9722 0 26.8987 0.249847 27.7783 0.749023L47.2227 11.7764C48.1021 12.2755 48.7855 12.9333 49.2725 13.75C49.7595 14.5668 50.0018 15.4744 50 16.4727V38.5273C50 39.5256 49.7576 40.4332 49.2725 41.25C48.7874 42.0667 48.1039 42.7245 47.2227 43.2236L27.7783 54.251C26.8987 54.7502 25.9722 55 25 55C24.0279 55 23.1022 54.7501 22.2227 54.251L2.77832 43.2236C1.89869 42.7245 1.21565 42.0668 0.730469 41.25C0.245334 40.4332 0.00187016 39.5256 0 38.5273V16.4727C1.92285e-05 15.4744 0.243481 14.5668 0.730469 13.75C1.21751 12.9332 1.90054 12.2755 2.77832 11.7764L22.2227 0.749023C23.1022 0.249919 24.0279 1.48516e-05 25 0ZM23.3867 13.1875C23.5117 12.6146 23.7148 12.0573 23.9961 11.5156C24.0065 11.4948 24.0117 11.4688 24.0117 11.4375V11.25C23.0742 11.7917 22.1888 12.3125 21.3555 12.8125L20.7148 12.4844C19.7148 11.8906 18.6055 11.4271 17.3867 11.0938C17.9492 11.8229 18.319 12.5573 18.4961 13.2969C18.6732 14.0365 18.7617 14.7812 18.7617 15.5312L18.7773 18.8438V33.4375C18.7773 33.6875 18.7253 33.8906 18.6211 34.0469C18.5169 34.1927 18.3971 34.3125 18.2617 34.4062C18.1367 34.5 17.9961 34.5781 17.8398 34.6406C22.1419 36.974 24.3815 38.1979 24.5586 38.3125C25.1836 37.8229 25.8555 37.349 26.5742 36.8906L26.6055 36.875V38.3125C28.1992 38.375 29.668 39.2865 31.0117 41.0469V24.125L25.043 21.625V25.5156L28.1992 26.9531L26.6055 27.7188C26.6055 32.5938 26.6003 35.0885 26.5898 35.2031C26.5794 35.3177 26.5482 35.4531 26.4961 35.6094C25.6732 35.0885 24.8555 34.5573 24.043 34.0156C22.5013 33.0573 21.7305 32.5677 21.7305 32.5469C21.7305 32.5156 21.8086 32.5 21.9648 32.5L22.6992 32.5156C23.0221 32.5156 23.1836 32.4688 23.1836 32.375V19.7031H23.1992L23.1836 14.8906C23.444 14.7135 23.694 14.5521 23.9336 14.4062C24.1732 14.25 24.3294 14.1458 24.4023 14.0938C26.0482 15.8021 27.0898 17.1198 27.5273 18.0469C28.0378 19.0573 28.293 19.9948 28.293 20.8594L28.4336 20.9375C28.7878 20.4688 29.1523 19.8958 29.5273 19.2188C29.9023 18.5312 30.2565 17.9583 30.5898 17.5C30.9232 17.0417 31.3763 16.5573 31.9492 16.0469L26.9492 11.0938L23.3867 13.1875Z"/>
          </svg> {/*  yo svg element matra Figma bata copy and paste as svg gareko ho hai sir. AI haina */}
          <div className="flex flex-col justify-center items-start text-white duration-500 group-hover:text-[#A3A3A3]">
            <h1 className="text-sm md:text-lg font-[MedievalTimes]">GAMERS HUB</h1>
            <h2 className="text-xs md:text-md font-[MedievalTimes]">ONLY FOR GAMERS</h2>
          </div>
      </Link>

      <div className="hidden sm:flex gap-2 md:gap-5">
        <Link to="/popular" className="text-white text-0.5xl md:text-1xl lg:text-2xl duration-500 hover:text-[#A3A3A3]">Popular Games</Link>
        <Link to="/recently" className="text-white text-0.5xl md:text-1xl lg:text-2xl duration-500 hover:text-[#A3A3A3]">Recently Released</Link>
        <Link to="/collections" className="text-white text-0.5xl md:text-1xl lg:text-2xl duration-500 hover:text-[#A3A3A3]">Collections</Link>
      </div>

      <Link to="/login" className="hidden sm:block w-[8%] bg-white text-black text-sm md:text-lg rounded-[5px] duration-500 hover:bg-[#A3A3A3] hover:text-white">
        <h1 className="text-center">Join</h1>
      </Link>

    </div>

  </div>
);