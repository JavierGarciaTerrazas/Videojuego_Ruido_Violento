import Phaser from "phaser";

export default class Gameintro extends Phaser.Scene {
    constructor() {
        super("Gameintro");
    }

    preload() {
        // Aquí puedes cargar los recursos necesarios para la escena de introducción
    }

    create() {// configurar la escena de introducción, incluyendo el fondo, el texto y las animaciones, 
    // así como la lógica para cambiar a la escena del juego cuando se presiona la tecla de espacio
        this.cameras.main.setBackgroundColor('#0c0d29'); // establecer el color de fondo de la escena

        const titleText = this.add.text(
            600,   // posición del texto en el eje x
            70,   // posición del texto en el eje y
            "Ruido Violento", 
            {
                fontSize: '64px',
                fill: '#f40d0d'
            }
        ).setOrigin(0.5);

        const introText = this.add.text(
            600,
            300,
            "La Tierra agoniza bajo siglos de contaminación, dando vida a una aberración mutante que encarna el pecado ambiental de la humanidad. Entre el humo tóxico y el caos, surge un guerrero legendario decidido a silenciar este horror y restaurar el equilibrio natural del planeta. Tu misión es clara: erradicar a la bestia para salvar lo que queda de vida y asegurar un futuro para nuestra especie. El destino del mundo se decide ahora, en el fragor de un combate épico. ¡Prepárense para el Ruido Violento!"
            , {
                fontSize: '24px',
                fill: '#284ac5',
                align: 'center',
                wordWrap: { width: 600 }
            }
        ).setOrigin(0.5);   

        const instructionText = this.add.text(
            600,
            600,
            'Presiona espacio para comenzar',
            {
                fontSize: '24px',
                fill: '#f5ca0a'
            }
        ).setOrigin(0.5);

         const instructionText1 = this.add.text(
            600,
            630,
            'Tecla A para atacar.',
            {
                fontSize: '24px',
                fill: '#f5ca0a',
            }
        ).setOrigin(0.5);
        
        const instructionText2 = this.add.text(
            600,
            660,
            'Teclas de flecha para correr y saltar.',
            {
                fontSize: '24px',
                fill: '#f5ca0a',
            }
        ).setOrigin(0.5); 
        

        this.tweens.add({
            targets: titleText, // objetivo de la animación, en este caso el texto del título
            alpha: 0, // propiedad a animar, en este caso la opacidad del texto
            duration: 1000, // duración de la animación en milisegundos
            ease: 'Power1', // tipo de interpolación para la animación, se pueden usar diferentes tipos como 'Linear', 'Bounce', etc. 
            yoyo: true, // hacer que la animación se reproduzca en reversa después de completarse, creando un efecto de parpadeo
            repeat: -1 // repetir la animación indefinidamente, se puede establecer un número específico para repetir un número determinado de veces
        });

        this.tweens.add({
            targets: introText, // objetivo de la animación, en este caso el texto del título
            scale: 1.2, // propiedad a animar, en este caso el tamaño del texto
            duration: 1000, // duración de la animación en milisegundos
            ease: 'Power1', // tipo de interpolación para la animación, se pueden usar diferentes tipos como 'Linear', 'Bounce', etc. 
            // yoyo: true, // hacer que la animación se reproduzca en reversa después de completarse, creando un efecto de parpadeo
            repeat: 0 // repetir la animación indefinidamente, se puede establecer un número específico para repetir un número determinado de veces
        });

        this.input.keyboard.on('keydown-SPACE', () => { // escuchar el evento de presionar la tecla de espacio
            this.scene.start('GameScene'); // cambiar a la escena del juego cuando se presiona la tecla de espacio
        });
    }

    update() {
        // Aquí puedes agregar lógica de actualización para la escena de introducción si es necesario
    }
}
