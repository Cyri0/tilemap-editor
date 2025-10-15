import Map from "./components/Map"
import Palette from "./components/Palette"
import TilesetSelector from "./components/TilesetSelector"
import TileProvider from "./context/TileContext"
import { TilesetProvider } from "./context/TilesetContext"

const App = () => {
  return (
    <div>
      <TileProvider>
      <TilesetProvider>
          <TilesetSelector/>
          <Palette/>
          <Map/>
      </TilesetProvider>
      </TileProvider>
    </div>
  )
}

export default App