import { Route, Routes } from "react-router-dom";
import {BookDetails, BookList} from "../page";

function AllRoutes() {
  return (
    <>
    <Routes>
        <Route path="/" element={<BookList title="Home Page"/>}/>
        <Route path="/topRated" element={<BookList title="Top Rated Page"/>}/>
        <Route path="/popular" element={<BookList title="Popular Page"/>}/>
        <Route path="/BookDetail" element={<BookDetails title="BookDetail"/>}/>

    </Routes>
    </>
  )
}

export default AllRoutes
