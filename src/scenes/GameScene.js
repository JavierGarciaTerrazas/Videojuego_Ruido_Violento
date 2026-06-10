import Phaser from "phaser";

export default class GameScene extends Phaser.Scene {
    constructor() { // constructor de la escena, se llama al constructor de la clase padre con super()
        super("GameScene"); // nombre de la escena, se puede usar para cambiar entre escenas
    }

    preload() { // cargar los recursos del juego, como imágenes, sonidos, etc. Se llama antes de crear la escena
        this.load.image('cielo', 'assets/Landscape/simple_natural_landscape_free_pixel_art_background_2.png'); // cargar una imagen con la clave 'cielo' y la ruta 'assets/sky.png'
        this.load.image('piso', 'assets//platform.png'); // cargar una imagen con la clave 'piso' y la ruta 'assets/platform.png'

        this.load.spritesheet('Guerrero_idle', 'assets/Guerrero/IDLE.png', { // 888x96 total, 6 frames horizontales
             frameWidth: 148, // 888 / 6 = 148
             frameHeight: 96
            });

        this.load.spritesheet('Guerrero_move', 'assets/Guerrero/RUN.png', { // 1184x96 total, 8 frames horizontales
             frameWidth: 148, // 1184 / 8 = 148
             frameHeight: 96
            });

        this.load.spritesheet('Guerrero_attack', 'assets/Guerrero/ATTACK 1.png', { // 740x96 total, 5 frames horizontales
             frameWidth: 148, // 740 / 5 = 148
             frameHeight: 96
            });

        this.load.audio('battle_scream', 'assets/Guerrero/battle-screamming.mp3'); // cargar un sonido con la clave 'battle_scream' y la ruta 'assets/battle-screamming.mp3'
        this.load.audio('espada_ataque', 'assets/Guerrero/espada_ataque.mp3'); // cargar un sonido con la clave 'espada_ataque' y la ruta 'assets/Guerrero/espada_ataque.mp3'
        this.load.audio('guerrero_run', 'assets/Guerrero/corriendo.mp3'); // cargar un sonido con la clave 'guerrero_run' y la ruta 'assets/Guerrero/corriendo.mp3'
        this.load.audio('guerrero_jump', 'assets/Guerrero/salto.mp3'); // cargar un sonido con la clave 'jump' y la ruta 'assets/Guerrero/salto.mp3'

        this.load.spritesheet('Enemigo_1_idle', 'assets/Enemigo_1/Idle.png', { // 2304x192 total, 8 frames horizontales
             frameWidth: 288,// ancho de cada frame en el spritesheet (2304 / 8 = 288)
             frameHeight: 155 // alto de cada frame en el spritesheet
            });

        this.load.spritesheet('Enemigo_1_move', 'assets/Enemigo_1/Move.png', { // 3456x192 total, 12 frames horizontales
             frameWidth: 288, // 3456 / 12 = 288
             frameHeight: 155
            });

        this.load.spritesheet('Enemigo_1_attack', 'assets/Enemigo_1/Attack1.png', { // 2880x192 total, 10 frames horizontales
             frameWidth: 288, // 2880 / 10 = 288
             frameHeight: 155
            });

        this.load.audio('enemigo_scream', 'assets/Enemigo_1/beast_scream.mp3'); // cargar un sonido con la clave 'beast_scream' y la ruta 'assets/Enemigo_1/beast_scream.mp3'
        this.load.audio('claw_attack', 'assets/Enemigo_1/claw_attack.mp3'); // cargar un sonido con la clave 'claw_attack' y la ruta 'assets/Enemigo_1/claw_attack.mp3'
        this.load.audio('enemigo_run', 'assets/Enemigo_1/running.mp3'); // cargar un sonido con la clave 'beast_run' y la ruta 'assets/Enemigo_1/runnnig.mp3'

    }

    create() {
        const cielo = this.add.image(710, 376.5, 'cielo'); // agregar la imagen cargada con la clave 'cielo' en la posición (400, 300)
        cielo.setDisplaySize(1420, 753); // establecer el tamaño del contenedor de credenciales para que se ajuste a la imagen de fondo, se posiciona en el centro de la pantalla

        // inicializar puntaje|

        this.score_guerrero = 0;   // variable para almacenar el puntaje del jugador, se puede usar para mostrar el puntaje en la pantalla o para determinar cuándo el jugador gana o pierde
        this.score_enemigo = 0;    // variable para almacenar el puntaje del enemigo, se puede usar para mostrar el puntaje en la pantalla o para determinar cuándo el enemigo gana o pierde

        this.scoreText_guerrero = this.add.text( 16, 16, 'Score Guerrero: 0', { // agregar un texto a la escena para mostrar el puntaje, se posiciona en (16, 16) y se le da un estilo con fontSize y fill
             fontSize: '32px',
             fill: '#199a12'
            }); // agregar un texto a la escena para mostrar el puntaje, se posiciona en (16, 16) y se le da un estilo con fontSize y fill

        this.scoreText_enemigo = this.add.text(450, 16, 'Score Enemigo: 0', { // agregar un texto a la escena para mostrar el puntaje, se posiciona en (16, 16) y se le da un estilo con fontSize y fill
             fontSize: '32px',
             fill: '#950a0a'
            }); // agregar un texto a la escena para mostrar el puntaje, se posiciona en (16, 16) y se le da un estilo con fontSize y fill

        // ---- estado de combate ----
        this.playerHealth = 100;     // vida del jugador
        this.enemyHealth = 100;      // vida del enemigo
        this.playerAlive = true;     // si el jugador sigue vivo
        this.enemyAlive = true;      // si el enemigo sigue vivo
        this.playerAttacking = false;// bloqueo mientras el jugador ataca (evita re-disparar)
        this.enemyAttacking = false; // bloqueo mientras el enemigo ataca
        this.enemyAttackCooldown = false; // tiempo de espera entre ataques del enemigo
        this.gameOver = false;       // si la partida terminó

        this.healthText_guerrero = this.add.text( 16, 56, 'Guerrero: 100', { // texto que muestra la vida de ambos personajes
             fontSize: '22px',
             fill: '#0b8f2e'
            }); 
        this.healthText_enemigo = this.add.text(450, 56, 'Enemigo: 100', { // texto que muestra la vida de ambos personajes
             fontSize: '22px',
             fill: '#800808'
            });
            
        const plataformas = this.physics.add.staticGroup(); // crear un grupo de objetos estáticos para las plataformas, no se moverán ni serán afectados por la gravedad
       
        // Dos pisos para cubrir todo el ancho de la pantalla (1420px)
        plataformas.create(400, 718, 'piso').setScale(2).refreshBody(); // piso cubriendo la a parte izquierda
        plataformas.create(1100, 718, 'piso').setScale(2).refreshBody(); // piso cubriendo la parte derecha

        // JUGADOR: Guerrero (frame 148x96, dibujo del personaje ~48x64)
        this.player = this.physics.add.sprite(200, 250, 'Guerrero_idle', 0);
        this.player.setBounce(0.2);
        this.player.body.setSize(48, 64); // hitbox del personaje real
        this.player.body.setOffset(43, 28); //  centrado horizontal (148-48)/2=50, alineado al pie 96-64=32
        this.player.setCollideWorldBounds(true);
        this.physics.add.collider(this.player, plataformas);
        
                //Sonidos de Guerrero (se crean una sola vez y se guardan en this para reutilizarlos)
        this.battle_scream = this.sound.add('battle_scream', { volume: 0.5 } );// sonido de grito de batalla
        this.espada_ataque = this.sound.add('espada_ataque', { volume: 0.5 } );// sonido de ataque de espada
        this.guerrero_run = this.sound.add('guerrero_run', { volume: 0.5, loop: true } );// sonido de correr del guerrero (en bucle mientras se mueve)
        this.guerrero_jump = this.sound.add('guerrero_jump', { volume: 0.5 } );// sonido de salto del guerrero


        // ENEMIGO: Enemigo_1 (NPC, sin control de teclado por ahora)
        this.enemigo = this.physics.add.sprite(600, 250, 'Enemigo_1_idle', 0);
        this.enemigo.setBounce(0.2);
        // Evita que el enemigo reciba impulso (velocidad) cuando colisiona
        // con el jugador. A diferencia de `setImmovable(true)`, `setPushable(false)`
        // mantiene la separación correcta contra plataformas estáticas y permite
        // que el enemigo siga apoyándose en el piso.
        this.enemigo.setPushable(false); // el enemigo no se empuja con el jugador
        this.enemigo.body.setSize(80, 90);
        this.enemigo.body.setOffset(75, 65);
        this.enemigo.setCollideWorldBounds(true);
        this.physics.add.collider(this.enemigo, plataformas);

                // Sonidos del Enemigo (se crean una sola vez y se guardan en this para reutilizarlos)
        this.enemigo_scream = this.sound.add('enemigo_scream', { volume: 0.5 } );// sonido de grito del enemigo
        this.claw_attack = this.sound.add('claw_attack', { volume: 0.5 } );// sonido de ataque de garra del enemigo
        this.enemigo_run = this.sound.add('enemigo_run', { volume: 0.5, loop: true } );// sonido de correr del enemigo (en bucle mientras persigue)


        // Collider jugador <-> enemigo
        // Comportamiento:
        // - Si el jugador está cayendo y toca la parte superior del enemigo: "stomp".
        //   Resultado: dañar al enemigo y rebotar al jugador hacia arriba.
        // - En cualquier otro caso de colisión (lateral): detener la velocidad
        //   horizontal del jugador para evitar que lo empuje.
        this.physics.add.collider(this.player, this.enemigo, (player, enemigo) => { // detectar "stomp": el jugador cae sobre el enemigo           
            const playerBottom = player.body.y + player.body.height; // y del pie del jugador
            const enemyTop = enemigo.body.y; // y de la parte superior del enemigo
            const falling = player.body.velocity.y > 150; // umbral para considerar que está cayendo

            if (falling && playerBottom <= enemyTop + 10) { // golpe tipo stomp: dañar al enemigo y rebotar al jugador              
                this.damageEnemy(10);
                player.setVelocityY(-250);
            } else { // colisión lateral/normal: detener al jugador horizontalmente   
                player.setVelocityX(0);
            }
        }, null, this);

        this.cursors = this.input.keyboard.createCursorKeys(); // crear un objeto para detectar las teclas de dirección (arriba, abajo, izquierda, derecha
        this.keyA = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.A); // tecla A para atacar (alternativa a espacio)

    // animaciones del jugador
        this.anims.create({
            key: 'walk', // animación de caminar del Guerrero
            frames: this.anims.generateFrameNumbers('Guerrero_move', {
                start: 0,
                end: 7 // 8 frames totales (0-7)
            }),
            frameRate: 12,
            repeat: -1
        });

        this.anims.create({
            key: 'turn',
            frames: [{
                key: 'Guerrero_idle',
                frame: 0
            }],
            frameRate: 20
        })

    // animaciones del enemigo
        this.anims.create({
            key: 'enemy_walk', // animación de movimiento del Enemigo_1
            frames: this.anims.generateFrameNumbers('Enemigo_1_move', {
                start: 0,
                end: 11 // 12 frames totales (0-11)
            }),
            frameRate: 12,
            repeat: -1
        });

        this.anims.create({
            key: 'enemy_idle', // animación de reposo del Enemigo_1
            frames: this.anims.generateFrameNumbers('Enemigo_1_idle', {
                start: 0,
                end: 7 // 8 frames totales (0-7)
            }),
            frameRate: 8,
            repeat: -1
        });

    // animaciones de ataque
        this.anims.create({
            key: 'attack', // ataque del Guerrero (no se repite, se reproduce una vez)
            frames: this.anims.generateFrameNumbers('Guerrero_attack', {
                start: 0,
                end: 4 // 5 frames totales (0-4)
            }),
            frameRate: 14,
            repeat: 0
        });

        this.anims.create({
            key: 'enemy_attack', // ataque del Enemigo_1 (no se repite)
            frames: this.anims.generateFrameNumbers('Enemigo_1_attack', {
                start: 0,
                end: 9 // 10 frames totales (0-9)
            }),
            frameRate: 14,
            repeat: 0
        });

    };

    // aplicar daño al enemigo
    damageEnemy = (amount) => {
        if (!this.enemyAlive) return;
        this.enemyHealth = Math.max(0, this.enemyHealth - amount);
        this.updateHealthText();
        this.enemigo_scream.play(); // grito del enemigo al recibir daño
        this.enemigo.setTint(0x555555); // oscurecer personaje al recibir daño
        this.time.delayedCall(150, () => { if (this.enemyAlive) this.enemigo.clearTint(); });// quitar el tint después de un breve retraso para simular un destello al recibir daño
        if (this.enemyHealth === 0) {
            this.enemyAlive = false;
            this.enemigo.setVelocityX(0);
            this.enemigo.setTint(0x555555); // oscurecer al enemigo para indicar que fue derrotado
            this.enemigo.anims.stop();
            this.enemigo_run.stop(); // dejar de sonar los pasos del enemigo al morir
            this.score_guerrero += 1; // aumentar puntaje del jugador al derrotar al enemigo
            this.updateScoreText();
            this.endGame('¡Victoria!', '#1aaf00'); // el jugador gana
        }
    };

    // aplicar daño al jugador

    damagePlayer = (amount) => {
        if (!this.playerAlive) return;
        this.playerHealth = Math.max(0, this.playerHealth - amount);
        this.updateHealthText();
        this.player.setTint(0xff5555); // destello rojo al recibir daño
        this.time.delayedCall(150, () => { if (this.playerAlive) this.player.clearTint(); });// quitar el tint después de un breve retraso para simular un destello al recibir daño
        if (this.playerHealth === 0) {
            this.playerAlive = false;
            this.player.setVelocityX(0);
            this.player.setTint(0xff0000);
            this.player.anims.play('turn');
            this.guerrero_run.stop(); // dejar de sonar los pasos del guerrero al morir
            this.score_enemigo += 1; // aumentar puntaje del enemigo al derrotar al jugador
            this.updateScoreText();
            this.endGame('Juego Terminado', '#af1a00'); // el jugador pierde
        }
    };

    // actualizar el texto de vida de ambos personajes
    updateHealthText = () => {
        this.healthText_guerrero.setText('Guerrero: ' + this.playerHealth);
        this.healthText_enemigo.setText('Enemigo: ' + this.enemyHealth);
    };

    // actualizar el texto de puntaje de ambos personajes
    updateScoreText = () => {
        this.scoreText_guerrero.setText('Score Guerrero: ' + this.score_guerrero);
        this.scoreText_enemigo.setText('Score Enemigo: ' + this.score_enemigo);
    };

    // enviar estadísticas de la partida al servidor
    sendGameStats = async () => {
        const payload = {
            score_guerrero: this.score_guerrero,
            playerHealth: this.playerHealth,
            score_enemigo: this.score_enemigo,
            enemyHealth: this.enemyHealth
        };

        const response = await fetch("http://localhost:3333/stats", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(payload)
        });

        if (!response.ok) {
            throw new Error(`Error ${response.status}: ${response.statusText}`);
        }

        const data = await response.json();
        console.log("Stats guardadas:", data);
        return data;
    };

    // terminar la partida mostrando un mensaje
    endGame = async (mensaje, color) => {
        this.gameOver = true;
        this.guerrero_jump.stop(); // sonido de salto si estaba sonando
        this.battle_scream .stop(); // sonido de grito de batalla si estaba sonando
        this.add.text(400, 260, mensaje, {
            fontSize: '64px',
            fill: color
        }).setOrigin(0.5).setDepth(10);
        this.add.text(400, 320, 'presiona ESPACIO para ver los puntajes', {
            fontSize: '20px',
            fill: '#ffffff'
        }).setOrigin(0.5).setDepth(10);

        try { // intentar enviar las estadísticas de la partida al servidor antes de permitir volver al menú
            await this.sendGameStats();
        } catch (error) {
            console.error('No se pudo enviar las estadísticas:', error);
        }
    };


    updateEnemy = () => { // Enemigo persigue al jugador y lo ataca cuerpo a cuerpo
        if (!this.enemigo || !this.enemigo.active) return; // si el enemigo no existe o está inactivo, no hacer nada
        if (!this.enemyAlive || !this.playerAlive) return; // si alguno ya cayó, el enemigo deja de actuar

        const enemyFrameW = 288;     // ancho del frame del Enemigo_1
        const enemyBodyW = 80;       // ancho de la caja de colisión del enemigo
        const enemyOffsetX = 75;     // offset x mirando a la derecha (debe coincidir con el de create())
        const enemyOffsetY = 65;     // offset y (igual en ambas direcciones)
        const enemySpeed = 100;      // velocidad de persecución del enemigo
        const attackRange = 60;     // distancia a la que el enemigo puede golpear al jugador

        const setEnemyDirection = (goingLeft) => { // función para ajustar la dirección del sprite y la hitbox del enemigo según si va hacia la izquierda o derecha
            this.enemigo.setFlipX(goingLeft);
            const offsetX = goingLeft
                ? enemyFrameW - enemyBodyW - enemyOffsetX // espejo: 288 - 80 - 75 = 133
                : enemyOffsetX;
            this.enemigo.body.setOffset(offsetX, enemyOffsetY);
        };

        const distanceX = this.player.x - this.enemigo.x; // diferencia horizontal entre jugador y enemigo
        const goingLeft = distanceX < 0;

        // mirar siempre hacia el jugador
        setEnemyDirection(goingLeft); // ajustar dirección del sprite y hitbox del enemigo según la posición del jugador

        if (this.enemyAttacking) { // si está en plena animación de ataque, no se mueve
            this.enemigo.setVelocityX(0);
            this.enemigo_run.stop(); // no suenan los pasos mientras ataca
            return;
        }

        if (Math.abs(distanceX) <= attackRange) { // jugador al alcance: atacar
            this.enemigo.setVelocityX(0);
            this.enemigo_run.stop(); // detener los pasos al llegar al jugador
            if (!this.enemyAttackCooldown) { // solo ataca si no está en tiempo de espera
                this.enemyAttacking = true;
                this.enemyAttackCooldown = true;
                this.enemigo.anims.play('enemy_attack', true);// reproducir animación de ataque del enemigo
                this.claw_attack.play(); // sonido de ataque de garra
                // Si el jugador está encima del enemigo (stomp) no aplicamos daño
                // para que el jugador pueda ejecutar el salto/ataque desde arriba sin recibir daño.
                const playerAbove = this.player.y < this.enemigo.y - 10;
                if (!playerAbove) {
                    this.damagePlayer(15); // golpe del enemigo
                }
                this.enemigo.once('animationcomplete-enemy_attack', () => {
                    this.enemyAttacking = false; // desbloquear al terminar la animación
                });
                this.time.delayedCall(1200, () => { this.enemyAttackCooldown = false; }); // espera entre golpes
            } else {
                this.enemigo.anims.play('enemy_idle', true); // esperando para volver a atacar
            }
        } else { // jugador lejos: perseguirlo
            this.enemigo.setVelocityX(goingLeft ? -enemySpeed : enemySpeed);
            this.enemigo.anims.play('enemy_walk', true);
            if (!this.enemigo_run.isPlaying) this.enemigo_run.play(); // pasos en bucle mientras persigue
        }
    };

    update() {

        // si la partida terminó, solo se permite volver al menú con ESPACIO
        if (this.gameOver) {
            if (this.cursors.space.isDown) {
                this.scene.start('GameStats'); // ver estadísiticas de la partida
            }
            return;
        }

        const frameW = 148;          // ancho del frame del Guerrero
        const bodyW = 48;            // ancho de la caja de colisión
        const normalOffsetX = 50;    // offset x mirando a la derecha (debe coincidir con el de create())
        const offsetY = 28;          // offset y (igual en ambas direcciones)
        const attackRange = 60;     // distancia a la que el jugador puede golpear al enemigo

        const setDirection = (goingLeft) => {
            this.player.setFlipX(goingLeft);
            const offsetX = goingLeft
                ? frameW - bodyW - normalOffsetX  // espejo: 288 - 80 - 75 = 133
                : normalOffsetX;
            this.player.body.setOffset(offsetX, offsetY);
        };

        // ataque del jugador con la tecla A (alternativa a espacio)
        if (Phaser.Input.Keyboard.JustDown(this.keyA) && !this.playerAttacking) {
            this.playerAttacking = true;
            this.player.setVelocityX(0);
            this.guerrero_run.stop(); // cortar los pasos al iniciar el ataque
            this.player.anims.play('attack', true);// reproducir animación de ataque
            this.espada_ataque.play(); // sonido del espadazo en cada golpe
                // Condición de ataque del jugador:
                // Solo conecta si está dentro de rango horizontal y además:
                // - está en el suelo (ataque normal) OR
                // - se encuentra por encima del enemigo (permite atacar desde el aire / stomp)
                const horizontalInRange = Math.abs(this.player.x - this.enemigo.x) <= attackRange;
                const playerAboveEnemy = this.player.y < this.enemigo.y - 10; // si el jugador está por encima
                if (horizontalInRange && (playerAboveEnemy || this.player.body.touching.down)) {
                    this.battle_scream.play(); // grito de batalla cuando el golpe conecta
                    this.damageEnemy(10); // daño del jugador
                }
            this.player.once('animationcomplete-attack', () => {
                this.playerAttacking = false; // desbloquear el movimiento al terminar la animación
            });
        }

        // movimiento del jugador (bloqueado mientras ataca)
        if (!this.playerAttacking) {
            const onGround = this.player.body.touching.down; // ¿está apoyado en el suelo?

            if(this.cursors.left.isDown) {
                this.player.setVelocityX(-160);
                setDirection(true);
                this.player.anims.play('walk', true);
                if (onGround && !this.guerrero_run.isPlaying) this.guerrero_run.play(); // pasos solo en el suelo

            } else if(this.cursors.right.isDown) {
                this.player.setVelocityX(160);
                setDirection(false);
                this.player.anims.play('walk', true);
                if (onGround && !this.guerrero_run.isPlaying) this.guerrero_run.play(); // pasos solo en el suelo

            } else {
                this.player.setVelocityX(0);
                this.player.anims.play('turn'); // pose de reposo (también evita quedar congelado en el último frame del ataque)
                this.guerrero_run.stop(); // quieto: no suenan los pasos
            }

            if (!onGround) this.guerrero_run.stop(); // en el aire tampoco suenan los pasos

            if(this.cursors.up.isDown && onGround) { // si la tecla de dirección arriba está presionada y el jugador está tocando el suelo
                this.player.setVelocityY(-500); // hacer que el jugador salte
                this.guerrero_jump.play(); // sonido de salto
                this.guerrero_run.stop(); // cortar los pasos al despegar
            }
        }

        // IA del enemigo: perseguir y atacar al jugador
        this.updateEnemy();

    }

}