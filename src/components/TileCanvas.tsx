import Tile from "./Tile"

const TileCanvas = () => {
  return (
    <section className="tileCanvas">
        {Array(20*20).fill("").map(_ => <Tile />)}
    </section>
  )
}

export default TileCanvas