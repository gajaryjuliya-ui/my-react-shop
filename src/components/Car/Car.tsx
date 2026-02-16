import type { JSX } from "react";

interface Props {
    brand: string;
    color: string;
}


export default function Car( props: Props):JSX.Element {
    const { brand, color } = props;
  return (
    <div style={{backgroundColor: color, color: "red" }}>
        Brand: { brand } Color: { color }
        {/* <img src="" alt="" /> */}
    </div>
  )
}
