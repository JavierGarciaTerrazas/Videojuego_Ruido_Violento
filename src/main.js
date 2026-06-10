import Phaser from "phaser";
import GameScene from "./scenes/GameScene.js";
import MenuScene from "./scenes/MenuScene.js";
import GameStats from "./scenes/GameStats.js";
import Gameintro from "./scenes/Gameintro.js";

const config = {   
  type: Phaser.AUTO, // phaser decide que renderizador usar (canvas o webgl)
  width: 1420, // 800 píxeles de ancho
  height: 753, // 600 píxeles de alto
  backgroundColor: "#000000",
  physics: {
    default: "arcade", // motor de física simple para juegos 2D, hay otros motores como matter.js
    arcade:{
      gravity: {
        y: 600
      },
      debug: false
    },
  },
  scene: [ MenuScene, GameScene, GameStats, Gameintro ] // escenas del juego, se pueden tener varias
}

new Phaser.Game(config); // crear una nueva instancia del juego con la configuración dada