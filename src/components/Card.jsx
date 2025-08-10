import Book from "../assets/Book.jpg";
import { Link } from "react-router-dom";
export function Card() {
  return (
    <div className="col">
      <div className="card shadow-sm">
          <img src={Book} alt="" className="card-img-top"/>
        <div className="card-body">
          <h5 className="card-title text-primary">Book Title</h5>
          <p className="card-text">Lorem ipsum dolor sit amet consectetur, adipisicing elit. Autem quibusdam veritatis hic est voluptates explicabo cumque doloribus magnam repellendus incidunt?</p>
          <div className="d-flex justify-content-between text-align-center">
            <Link to="/BookDetail" className="btn btn-sm btn-outline-primary stretched-link">Read more</Link>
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


