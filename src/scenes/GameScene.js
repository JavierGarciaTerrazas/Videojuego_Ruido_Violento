import Phaser from "phaser";

export default class GameScene extends Phaser.Scene {
    constructor() { // constructor de la escena, se llama al constructor de la clase padre con super()
        super("GameScene"); // nombre de la escena, se puede usar para cambiar entre escenas
    }

    preload() { // cargar los recursos del juego, como imágenes, sonidos, etc. Se llama antes de crear la escena
        this.load.image('cielo', 'assets/sky.png'); // cargar una imagen con la clave 'cielo' y la ruta 'assets/sky.png'
        this.load.image('piso', 'assets/platform.png'); 
        this.load.image('estrella', 'assets/star.png'); 
        this.load.image('bomba', 'assets/bomb.png');

        

        this.load.spritesheet('personaje', 'assets/dude.png', {
             frameWidth: 32, 
             frameHeight: 48 
            });

    }

    create() {
        this.add.image(400, 300, 'cielo'); // agregar la imagen cargada con la clave 'cielo' en la posición (400, 300)

        // inicializar puntaje

        this.score = 0;   // variable para almacenar el puntaje del jugador, se puede usar para mostrar el puntaje en la pantalla o para determinar cuándo el jugador gana o pierde

        this.scoreText = this.add.text( 16, 16, 'Score: 0', {
             fontSize: '32px', 
             fill: '#000' 
            }); // agregar un texto a la escena para mostrar el puntaje, se posiciona en (16, 16) y se le da un estilo con fontSize y fill


        
        const plataformas = this.physics.add.staticGroup(); // crear un grupo de objetos estáticos para las plataformas, no se moverán ni serán afectados por la gravedad

        
        
        plataformas.create(400, 568, 'piso').setScale(2).refreshBody(); // agregar la imagen cargada con la clave 'piso' en la posición (400, 568)
        plataformas.create(600, 400, 'piso');
        plataformas.create(50, 250, 'piso');
        plataformas.create(750, 220, 'piso');
        
        this.estrellas = this.physics.add.group({ // crear un grupo de objetos dinámicos para las estrellas, serán afectados por la gravedad
            key: 'estrella', // usar la imagen cargada con la clave 'estrella' para los objetos del grupo    
            repeat: 11, // repetir la creación de objetos 11 veces (total 12 objetos)
            setXY: { // establecer la posición inicial de los objetos del grupo
                x: 12, // posición x del primer objeto
                y: 0, // posición y del primer objeto
                stepX: 70 // distancia en x entre cada objeto creado
            }
        }); 

        this.bombas = this.physics.add.group(); // crear un grupo de objetos dinámicos para las bombas, serán afectados por la gravedad

        this.physics.add.collider(this.estrellas, plataformas); // agregar colisión entre las estrellas y las plataformas
        this.physics.add.collider(this.bombas, plataformas);

        this.player = this.physics.add.sprite(100, 250, 'personaje'); // agregar un sprite con la imagen cargada con la clave 'personaje' en la posición (100, 450)
        this.player.setBounce(0.2); // hacer que el jugador rebote un poco al caer

        this.player.setCollideWorldBounds(true); // hacer que el jugador no pueda salir de los límites del mundo
        this.physics.add.collider(this.player, plataformas);

        this.physics.add.overlap( // agregar superposición entre el jugador y las estrellas, se llama a la función collectStar cuando el jugador toca una estrella
            this.player, // objeto 1: el jugador
            this.estrellas, // objeto 2: las estrellas
            this.collectStar, // función que se llama cuando el jugador toca una estrella
            null, // función de proceso adicional (opcional), se puede usar para verificar condiciones antes de llamar a la función collectStar
            this // contexto de la función collectStar, se refiere a la escena actual
        )

        this.physics.add.collider(
            this.player,
            this.bombas,
            this.hitBomb,
            null,
            this
        )

        this.cursors = this.input.keyboard.createCursorKeys(); // crear un objeto para detectar las teclas de dirección (arriba, abajo, izquierda, derecha)

    // animaciones del jugador
        this.anims.create({
            key: 'left',
            frames: this.anims.generateFrameNames('personaje',{
                start: 0,
                end: 3
            }),
            frameRate: 10,
            repeat: -1
        });

        this.anims.create({
            key: 'right',
            frames: this.anims.generateFrameNames('personaje',{
                start: 5,
                end: 8
            }),
            frameRate: 10,
            repeat: -1
        });

        this.anims.create({
            key: 'turn',
            frames: [{
                key: 'personaje',
                frame: 4
            }],
            frameRate: 20
        })

    };

    collectStar = (player, star) => { // función que se llama cuando el jugador toca una estrella
        star.disableBody(true, true); // desactivar la estrella (ocultarla y deshabilitar su cuerpo físico)
        
        this.score += 10;

        this.scoreText.setText('Score: ' + this.score); // actualizar el texto del puntaje con el nuevo valor
    
        if(this.estrellas.countActive(true) === 0) { // si no quedan estrellas activas (todas han sido recolectadas)
            
            this.estrellas.getChildren().forEach((child)=> {
                child.enableBody(true, child.x, 0, true, true); //rehabilitar cada estrella, colocándola en su posición original (x) y en la parte superior del mundo (y=0)
            })

            const x = ( player.x < 400)
                ? Phaser.Math.Between(400, 800) // si el jugador está a la izquierda del centro, generar una bomba en la mitad derecha del mundo
                : Phaser.Math.Between(0, 400); // si el jugador está a la derecha del centro, generar una bomba en la mitad izquierda del mundo
        
                const bomba = this.bombas.create(x, 16, 'bomba'); // crear una bomba en la posición (x, 16) con la imagen cargada con la clave 'bomba'
                bomba.setBounce(1); // hacer que la bomba rebote completamente al caer
                bomba.setCollideWorldBounds(true)
                bomba.setVelocity(
                    Phaser.Math.Between(-300, 300)
                    , 20); // darle una velocidad aleatoria a la bomba en x y una velocidad fija en y
            }
    };

    hitBomb = (player, bomb) => { // función que se llama cuando el jugador toca una bomba
        player.setTint(0xff0000); // cambiar el color del jugador a rojo para indicar que ha sido golpeado
        this.physics.pause(); // pausar la física del jugador para detener su movimiento
        player.anims.play('turn'); // reproducir la animación 'turn' del jugador, que muestra al jugador de pie sin moverse
        this.gameOver = true; // establecer una variable para indicar que el juego ha terminado, se puede usar para mostrar un mensaje de "Game Over" o para reiniciar el juego

        this.gameOverText = this.add.text(400, 300, 'Juego Terminado', { // agregar un texto a la escena para mostrar el mensaje de "Game Over", se posiciona en el centro de la pantalla

            fontSize: '64px',
            fill: '#af1a00'
        }).setOrigin(0.5) // establecer el origen del texto en el centro para que se posicione correctamente en el centro de la pantalla
        .setDepth(10) // establecer la profundidad del texto para que se muestre por encima de otros objetos en la escena
    }


    update() {

        
        
        if(this.cursors.left.isDown) { // si la tecla de dirección izquierda está presionada
            this.player.setVelocityX(-160); // mover el jugador a la izquierda
            this.player.anims.play('left', true); // reproducir la animación 'left' del jugador, el segundo parámetro indica que se repita la animación mientras se mantenga la tecla presionada
            
        } else if(this.cursors.right.isDown) { // si la tecla de dirección derecha está presionada
            this.player.setVelocityX(160); // mover el jugador a la derecha    
            this.player.anims.play('right', true); // reproducir la animación 'right' del jugador, el segundo parámetro indica que se repita la animación mientras se mantenga la tecla presionada

        } else { // si no se presiona ninguna tecla de dirección
            this.player.setVelocityX(0); // detener el movimiento horizontal del jugador
            this.player.anims.stop();
        }

        if(this.cursors.up.isDown && this.player.body.touching.down) { // si la tecla de dirección arriba está presionada y el jugador está tocando el suelo
            this.player.setVelocityY(-500); // hacer que el jugador salte
        }

        // lógica para reiniciar el juego después de un Game Over

        if (this.gameOver && this.cursors.space.isDown) { // si el juego ha terminado y se presiona la tecla de espacio{}
            this.gameOver = false; // reiniciar la variable de Game Over para permitir reiniciar el juego nuevamente
            // this.scene.restart(); // reiniciar la escena
            this.scene.start('MenuScene'); // volver a la escena del menú para reiniciar el juego
        }

    }

}