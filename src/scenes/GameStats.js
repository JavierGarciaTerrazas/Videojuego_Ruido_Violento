import Phaser from 'phaser';

export default class GameStats extends Phaser.Scene {
    constructor() {
        super("GameStats");
    }

    create() {
        // fondo para la pantalla de estadísticas
        this.add.rectangle(710, 376.5, 1420, 753, 0x0c0d29, 1);

        this.add.text(710, 110, 'Estadísticas de la partida', {
            fontSize: '36px',
            fill: '#ffffff'
        }).setOrigin(0.5);

        this.statsText = this.add.text(710, 220, 'Cargando...', {
            fontSize: '24px',
            fill: '#ffffff',
            align: 'center',
            wordWrap: { width: 800 }
        }).setOrigin(0.5);

        this.totalText = this.add.text(710, 330, '', {
            fontSize: '28px',
            fill: '#ffff00',
            align: 'center',
            wordWrap: { width: 800 }
        }).setOrigin(0.5);

        this.add.text(710, 680, 'Presiona ESPACIO para volver al menú', {
            fontSize: '20px',
            fill: '#ffffff'
        }).setOrigin(0.5);

        this.input.keyboard.once('keydown-SPACE', () => {
            this.scene.start('MenuScene');
        });

        this.loadGameStats();
    }

    loadGameStats = async () => { // función asíncrona para cargar las estadísticas del juego desde el servidor, 
    // manejando errores y actualizando el texto en la pantalla de estadísticas con los resultados obtenidos 
    // o un mensaje de error si no se pudieron cargar las estadísticas
        try {
            const response = await fetch('http://localhost:3333/stats', {
                method: 'GET',
                headers: {
                    'Content-Type': 'application/json'
                }
            });

            if (!response.ok) {
                throw new Error(`Error ${response.status}: ${response.statusText}`);
            }

            const data = await response.json();
            const totals = this.calculateTotals(data);

            this.statsText.setText('Estadísticas cargadas desde la base de datos');
            this.totalText.setText(`Score Guerrero total: ${totals.score_guerrero}\nScore Enemigo total: ${totals.score_enemigo}`);
        } catch (error) {
            console.error('No se pudieron cargar las estadísticas:', error);
            this.statsText.setText('No se pudieron cargar las estadísticas. Revisa el servidor.');
            this.totalText.setText('');
        }
    };

    calculateTotals = (data) => { // calcular los totales de score_guerrero y score_enemigo sumando todas las partidas del array recibido
        let score_guerrero = 0;
        let score_enemigo = 0;

        if (Array.isArray(data)) { // el endpoint /stats devuelve un array con todas las partidas guardadas
            data.forEach(item => { // iterar sobre cada partida y acumular sus puntajes
                score_guerrero += Number(item.score_guerrero || 0); // sumar score_guerrero, usando 0 si la propiedad no existe o es null
                score_enemigo += Number(item.score_enemigo || 0); // sumar score_enemigo, usando 0 si la propiedad no existe o es null
            });
        }

        return { score_guerrero, score_enemigo };
    };
}


