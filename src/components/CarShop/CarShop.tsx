import type { JSX } from "react";
import Car from "../Car/Car";


export default function CarShop():JSX.Element {
  return (
    <div>
      <h1>Car Shop</h1>
      <h2>Cars</h2>
      {/* ВЫЗЫВАЕМ */}
    <Car brand={"Mercedes"} color={"green"} />
    <Car brand={"Tesla"} color={"black"} />
    <Car brand={"Lada"} color={"yellow"} />
    <Car brand={"Honda"} color={"pink"} />
    <Car brand={"Kia"} color={"white"} />
    <Car brand={"Audi"} color={"brown"} />
    <Car brand={"Opel"} color={"blue"} />
    <Car brand={"BYD"} color={"yellowgreen"} />
    {/* brand
    price
    gears */}
    </div>
  )
}
