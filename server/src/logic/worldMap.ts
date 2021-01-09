// import * as TileMap from "../assets/tilemaps/multiple-layers.json";

export interface ITiledMapLayer {
  data: string;
  encoding: string;
  height: number;
  name: string;
  opacity: number;
  type: string;
  visible: boolean;
  width: number;
  x: number;
  y: number;
}

export interface ITiledMapTileset {
  columns: number;
  firstgid: number;
  image: string;
  imageheight: number;
  imagewidth: number;
  margin: number;
  name: string;
  spacing: number;
  tilecount: number;
  tileheight: number;
  tilewidth: number;
}

export interface ITiledMap {
  height: number;
  layers: ITiledMapLayer[];
  nextobjectid: number;
  orientation: string;
  renderorder: string;
  tiledversion: string;
  tileheight: number;
  tilesets: ITiledMapTileset[];
  tilewidth: number;
  type: string;
  version: number;
  width: number;
}

export default class WorldMap {
  public tiledMap: any;
  // public tiledMap: ITiledMap;
  constructor() {
    // this.tiledMap = TileMap;
  }
  createWorldMap() {
    // prettier-ignore
    
  }
}
