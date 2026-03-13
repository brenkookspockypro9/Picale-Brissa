class Juego extends Phaser.Scene {

    constructor() {
        super("Juego");
    }

    preload() {
        // carga de imagenes y recursos
        this.load.image("estrella", "choso.jpg");
        this.load.image("pizza", "geto-gojo.jpeg");
        this.load.image("meme", "yuta.jpg");
    }

    create() {
        // Texto oculto para que aparezca al final
        this.textoGanaste = this.add.text(
            this.scale.width / 2,
            this.scale.height / 2,
            "FELICIDADES",
            {
                fontSize: "50px",
                color: "#d6a4ff"
            }
        ).setOrigin(0.5).setAlpha(0); // texto invisible

        // variable puntos
        this.puntos = 0;

        // texto puntos
        this.textoPuntos = this.add.text(
            20,
            20,
            "Puntos: 0",
            {
                fontSize: "28px",
                color: "#ffffff"
            }
        );

        // grupo de imagenes agregadas
        this.cubierta = this.add.group();

        // las imagenes que aparecen en juego
        this.imagenesJuego = ["pizza", "estrella", "meme"];

        // confi cuadricula de imagenes
        let tamaño = 200;
        let columnas = Math.floor(this.scale.width / tamaño);
        let filas = Math.floor(this.scale.height / tamaño);
        let offsetX = (this.scale.width - (columnas * tamaño)) / 2;
        let offsetY = (this.scale.height - (filas * tamaño)) / 2;

        // creacion de cuadricula
        for (let x = 0; x < columnas; x++) {
            for (let y = 0; y < filas; y++) {
                let imagenRandom = Phaser.Utils.Array.GetRandom(this.imagenesJuego);
                let posX = offsetX + x * tamaño + tamaño / 2;
                let posY = offsetY + y * tamaño + tamaño / 2;

                let img = this.add.image(posX, posY, imagenRandom);
                img.setDisplaySize(tamaño, tamaño);
                img.setInteractive();

                this.cubierta.add(img);

                // juego CLIC
                img.on("pointerdown", () => {
                    // Sumar puntos según la textura
                    if (img.texture.key === "estrella") this.puntos += 1;
                    else if (img.texture.key === "pizza") this.puntos += 2;
                    else if (img.texture.key === "meme") this.puntos += 3;

                    this.textoPuntos.setText("Puntos: " + this.puntos);

                    // Animación de desaparición, elimina las imgs
                    this.tweens.add({
                        targets: img,
                        scale: 0,
                        alpha: 0,
                        duration: 200,
                        onComplete: () => {
                            // Elimina imagen sin que aparezca el texto de felicitacion
                            this.cubierta.remove(img, true, true);

                            // revisar que todas las imgs fueron eliminadas
                            if (this.cubierta.getLength() === 0) {
                                // Animacion del texto de victoria 
                                this.tweens.add({
                                    targets: this.textoGanaste,
                                    alpha: 1,
                                    scale: 1.2,
                                    duration: 500,
                                    ease: 'Bounce.easeOut'
                                });
                            }
                        }
                    });
                });
            }
        }

        // boton de reinicio
        let botonReiniciar = this.add.text(
            this.scale.width - 120,
            20,
            "Reiniciar",
            {
                fontSize: "24px",
                backgroundColor: "#000",
                color: "#ffffff",
                padding: { x: 10, y: 5 }
            }
        ).setInteractive();

        botonReiniciar.on("pointerdown", () => {
            this.scene.restart();
        });
    }
}