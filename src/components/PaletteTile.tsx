type PalettePropsType = {
    idx: number,
    tilesPerRow: number,
    image: string
}

const PaletteTile = ({ idx, tilesPerRow, image }: PalettePropsType) => {

    const tileCoordinates = {x: (Math.floor(idx / tilesPerRow)), y: (idx % tilesPerRow)}

    return (
        <div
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