import Phaser from "phaser";

export default class MenuScene extends Phaser.Scene {
    constructor() {
        super("MenuScene");
    }

    preload() {

    }

    create() {
        const startText = this.add.text(
            170,   // posición del texto en el eje x
            250,   // posición del texto en el eje y
            "Mi primer juego con Phaser", 
            {
                fontSize: '30px',
                fill: '#f40d0d'
            }
        );
        const instructionText = this.add.text(
            225,
            300,
            'presiona espacio para comenzar',
            {
                fontSize: '20px',
                fill: '#0af512'
            }
        );

        this.cameras.main.setBackgroundColor('#0c0d29'); // establecer el color de fondo de la escena
    
        this.tweens.add({
            targets: startText, // objetivo de la animación, en este caso el texto de inicio
            alpha: 0, // propiedad a animar, en este caso la opacidad del texto
            duration: 500, // duración de la animación en milisegundos
            ease: 'Power1', // tipo de interpolación para la animación, se pueden usar diferentes tipos como 'Linear', 'Bounce', etc. 
            yoyo: true, // hacer que la animación se reproduzca en reversa después de completarse, creando un efecto de parpadeo
            repeat: -1 // repetir la animación indefinidamente, se puede establecer un número específico para repetir un número determinado de veces
        })

        this.tweens.add({
            targets: instructionText, // objetivo de la animación, en este caso el texto de instrucciones
            alpha: 0, // propiedad a animar, en este caso la opacidad del texto
            duration: 500, // duración de la animación en milisegundos  
            ease: 'Linear', // tipo de interpolación para la animación, se pueden usar diferentes tipos como 'Linear', 'Bounce', etc.
            yoyo: true, // hacer que la animación se reproduzca en reversa después de completarse, creando un efecto de parpadeo
            repeat: -1 // repetir la animación indefinidamente, se puede establecer un número específico para repetir un número determinado de veces
        })

        this.input.keyboard.on('keydown-SPACE', () => { // escuchar el evento de presionar la tecla de espacio
            this.scene.start('GameScene'); // cambiar a la escena del juego cuando se presiona la tecla de espacio
        });
    }

    update() {

    }
}