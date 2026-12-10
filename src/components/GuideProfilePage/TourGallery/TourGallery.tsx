import "./TourGallery.css"
import tourPic1 from "../../../assets//tour-gallery/tour-pic1.png"
import tourPic2 from "../../../assets//tour-gallery/tour-pic2.png"
import tourPic3 from "../../../assets//tour-gallery/tour-pic3.png"

const tourItems = [{
    name:"Parthenon",
    image:tourPic1,
},
{
    name:"Acropolis Museum",
    image:tourPic2,
},
{
    name:"Temple of Poseidon",
    image:tourPic3,
}]

export function TourGallery() {
return(
    <section className="tour-gallery">
        <h2 className="tour-gallery__title">Tour Gallery</h2>
        <ul className="tour-gallery__list">
          {tourItems.map((item)=> <li className="tour-gallery__item">
            <img src={item.image} alt="tour-galery-image" className="tour-gallery__img" />
            <p className="tour-gallery__text">{item.name}</p>
          </li>)  }
        </ul>
    </section>
)
}