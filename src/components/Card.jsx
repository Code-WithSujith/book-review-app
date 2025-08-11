import {Book,PopularBook,TopRatedBook} from "../assets";
import { Link } from "react-router-dom";
export function Card({title}) {
  return (
    <div className="col">
      <div className="card shadow-sm">
          {/* <img src={Book} alt="" className="card-img-top"/> */}
          {title === "Home Page" ?(
            <img src={Book} alt="Home Book" className="card-img-top"/>
          ): title === "Top Rated Page" ?(
            <img src={PopularBook} alt="Popular Book" className="card-img-top"/>
          ):title === "Popular Page" ?(
            <img src={TopRatedBook} alt="Top Rated Book" className="card-img-top"/>
          ): (console.log(title))
          }
        <div className="card-body">
          <h5 className="card-title text-primary">Book Title</h5>
          <p className="card-text">Lorem ipsum dolor sit amet consectetur, adipisicing elit. Autem quibusdam veritatis hic est voluptates explicabo cumque doloribus magnam repellendus incidunt?</p>
          <div className="d-flex justify-content-between text-align-center">
            <Link to="/BookDetail" state={{title}} className="btn btn-sm btn-outline-primary stretched-link">Read more</Link>
            <small>
              <i className="bi bi-star-fill text-warning"></i>
               8.45|758 review
            </small>
          </div>
        </div>
      </div>
    </div>
  )
}


