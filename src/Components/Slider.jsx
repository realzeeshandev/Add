import "./Slider.css";

export default function Slider() {
  return (
    <div className="slider">
     
      <input type="radio" name="slider" id="slide1" defaultChecked />
      <input type="radio" name="slider" id="slide2" />
      <input type="radio" name="slider" id="slide3" />
      <input type="radio" name="slider" id="slide4" />

     
      <div className="slides">
        <div className="slide">
          <img src="https://picsum.photos/id/1015/800/400" alt="Image 1" />
        </div>
        <div className="slide">
          <img src="https://picsum.photos/id/1016/800/400" alt="Image 2" />
        </div>
        <div className="slide">
          <img src="https://picsum.photos/id/1020/800/400" alt="Image 3" />
        </div>
        <div className="slide">
          <img src="https://picsum.photos/id/1024/800/400" alt="Image 4" />
        </div>
      </div>

      {/* Dots */}
      <div className="navigation">
        <label htmlFor="slide1"></label>
        <label htmlFor="slide2"></label>
        <label htmlFor="slide3"></label>
        <label htmlFor="slide4"></label>
      </div>
    </div>
  );
}