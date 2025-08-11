import { useLocation } from "react-router-dom";
import {Book, PopularBook,TopRatedBook} from "../assets";

export function BookDetails() {
  const location = useLocation();
  const { title } = location.state || {};
  const booktype = ["Historic", "Love", "Adventure"];
  console.log('title :', title);
  return (
    <main className="Container p-5">
      <div className="text-danger py-3 border-bottom mb-3">Book Details</div>
      <div className="row">
        <div className="col-md-4">
          {/* <img src={Book} alt="Book" className="img-fluid img-thumbnail"/> */}
          {title === "Home Page" ? (
            <img src={Book} alt="Book" className="img-fluid img-thumbnail" />
          ) : title === "Top Rated Page" ? (
            <img src={PopularBook} alt="Book" className="img-fluid img-thumbnail" />
          ) : title === "Popular Page" ? (
            <img src={TopRatedBook} alt="Book" className="img-fluid img-thumbnail" />
          ) : null}
        </div>
        <div className="col-md-8">
          <h4 className="text-primary">Book Title</h4>
          <p className="mt-3">Lorem ipsum dolor sit amet, consectetur adipisicing elit. Quos debitis hic molestiae sapiente perspiciatis cupiditate non nemo. Hic nesciunt alias corporis sit praesentium, odio, autem voluptas recusandae eum, voluptatem magni at ab quidem quas libero eaque quasi quis modi reiciendis?</p>
          <p className="d-flex gap-2">
            {booktype.map((type, index) => (<span key={index} className="badge bg-danger mt-3">{type}</span>))}
          </p>
          <p className="mt-3">
            <i className="bi bi-star-fill text-warning"></i> 8.92
            | <i className="bi bi-people-fill text-success"></i>7989 views
          </p>

          <table className="table table-bordered w-50 mt-2">
            <tbody>
              <tr>
                <th>Book Name</th>
                <td>Kalki Story</td>
              </tr>
              <tr>
                <th>Book Price</th>
                <td>300/-</td>
              </tr>
              <tr>
                <th>Total Pages</th>
                <td>580 Pages</td>
              </tr>
            </tbody>
          </table>
        </div>

      </div>
    </main>
  )
}


