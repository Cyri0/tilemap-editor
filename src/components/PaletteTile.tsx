import { useContext } from "react"
import { TilesetContext } from "../context/TilesetContext"

type PalettePropsType = {
    idx: number,
    tilesPerRow: number,
    image: string
}

const PaletteTile = ({ idx, tilesPerRow, image }: PalettePropsType) => {
    const { selectTile } = useContext(TilesetContext)
    const tileCoordinates = {y: (Math.floor(idx / tilesPerRow)), x: (idx % tilesPerRow)}

    return (
        <div
            onClick={() => {
                selectTile({x: tileCoordinates.x, y: tileCoordinates.y, image: image, tilesPerRow: tilesPerRow})
                console.log("hi");
            }}
            title={tileCoordinates.x + "," + tileCoordinates.y}
            style={{
                backgroundImage: `url(${image})`,
                backgroundSize: tilesPerRow * 100 + "%",
                backgroundPositionX: ((idx % tilesPerRow) * -100) + "%",
                backgroundPositionY: (Math.floor(idx / tilesPerRow) * -100) + "%",
            }}
        ></div>
    )
}

export default PaletteTile