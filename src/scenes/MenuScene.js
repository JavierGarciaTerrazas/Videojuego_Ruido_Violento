import Phaser from "phaser";

export default class MenuScene extends Phaser.Scene {
    constructor() {
        super("MenuScene");
    }

    preload() {
        this.load.image('Arbol_4', 'assets/Arbol_4.png')
        this.load.audio('intro_music', 'assets/intro_music.mp3');

    }

    create() {
        const arbol_4 = this.add.image(100, 300, 'Arbol_4');
        arbol_4.setDisplaySize(300, 300);

        let music = this.sound.get('intro_music'); // verificar si la música ya está cargada en el sistema de sonido
        if (!music) { // si la música no está cargada, agregarla al sistema de sonido
            music = this.sound.add('intro_music', { loop: true, volume: 0.5 });
            music.play();
        } // si la música ya está cargada, simplemente reproducirla

        const startText = this.add.text(
            270,   // posición del texto en el eje x
            250,   // posición del texto en el eje y
            "Ruido Violento", 
            {
                fontSize: '50px',
                fill: '#f40d0d'
            }
        );
        const instructionText = this.add.text(
            270,
            300,
            'presiona espacio para comenzar',
            {
                fontSize: '20px',
                fill: '#f5ca0a'
            }
        );

        this.cameras.main.setBackgroundColor('#0c0d29'); // establecer el color de fondo de la escena
    
        this.tweens.add({
            targets: startText, // objetivo de la animación, en este caso el texto de inicio
            alpha: 0, // propiedad a animar, en este caso la opacidad del texto
            duration: 1000, // duración de la animación en milisegundos
            ease: 'Power1', // tipo de interpolación para la animación, se pueden usar diferentes tipos como 'Linear', 'Bounce', etc. 
            yoyo: true, // hacer que la animación se reproduzca en reversa después de completarse, creando un efecto de parpadeo
            repeat: 0 // repetir la animación indefinidamente, se puede establecer un número específico para repetir un número determinado de veces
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
            this.scene.start('Gameintro'); // cambiar a la escena del juego cuando se presiona la tecla de espacio
        });
    }

    update() {

    }
}