import landImage from "../assets/landing-image.png";
import NavBar from "./NavBar";

function HeroSection() {
  const handleClick = () => {
    console.log("Clicked");
  };

  return (
    <>
      <div className="container sm-w[100%] mycontainer bg-white  pt-10 pl-30 pb-30 pr-30 flex flex-col justify-between rounded-2xl  shadow-lg">
        <NavBar />
        <div className="flex flex-col md:flex-row m-6">
          <div className="grow-1  flex flex-col items-start justify-center gap-10 ">
            <h2 className="text-sky-800 text-center sm:text-left  text-5xl font-bold">
              UNLOCK YOUR CREATIVE FLOW
            </h2>
            <h4 className=" text-xl text-center sm:text-left text-gray-600 sm:text-slate-600">
              Simplify your projects, collaborate effortlessly, and bring ideas
              to life with our intuitive platform.
            </h4>
            <div className="w-sm flex justify-between flex-col  sm:flex-row">
              <button
                onClick={handleClick}
                className="text-white bg-sky-700 p-3 rounded-md cursor-pointer mybuttons"
              >
                Get Started
              </button>
              <button
                onClick={handleClick}
                className="text-white bg-sky-700 p-3 rounded-md cursor-pointer mybuttons "
              >
                Watch Demo
              </button>
            </div>
          </div>
          <div className="grow-1 flex justify-center items-center">
            <img src={landImage} alt="landing" className="myImage" />
          </div>
        </div>
      </div>
    </>
  );
}

export default HeroSection;
