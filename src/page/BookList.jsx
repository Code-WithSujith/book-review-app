import { useEffect } from "react"
import { Card } from "../components";
export function BookList({title}) {
  useEffect(()=>{
document.title = title;
  },[])
  return (
    <div className="container">
      {title == "Home Page"?(
        <div className="bg-body-tertiary border p-5 mb-5">
          <h3 className="text-primary text-center">Welcom to Karka Thamizha</h3>
          <p className="lead">Lorem, ipsum dolor sit amet consectetur adipisicing elit. Facilis, iure. Quam eos modi dolorum ratione deserunt vitae neque exercitationem incidunt illo architecto nisi aspernatur rerum hic cupiditate, unde quod ducimus.</p>
        </div>
      ):("")}
    <main className="text-center py-3 border-bottom text-danger">{title}</main>
    <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-3 p-2">
      <Card title={title}/>
      <Card title={title}/>
      <Card title={title}/>
      <Card title={title}/>
      <Card title={title}/>
      <Card title={title}/>

    </div>

    </div>
  )
}


