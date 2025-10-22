
// PERMETTE DI CARICARE DEGLI ASSETS
function preload() {
    this.load.image('player','img/Astro.png');    
    this.load.image('alien1','img/Alien1.png');
    this.load.image('alien2','img/Alien2.png');
    this.load.image('alien3','img/Alien3.png');
    this.load.image('platform','img/platform.png');

}

const gameState = {
    score: 0,
    delayTime: 1000,
    level: 1,
    gameOver: false,
};

function create() {
    
    gameState.player = this.physics.add.sprite(320, 300, 'player').setScale(0.5);
    const platforms = this.physics.add.staticGroup(); //crea un gruppo di oggetti statici
    platforms.create(225,510,'platform');//aggiunge una piattaforma al gruppo
    
    gameState.player.setCollideWorldBounds(true); //impedisce al player di uscire dai bordi del mondo di gioco
    this.physics.add.collider(gameState.player,platforms); //aggiunge la collisione tra player e piattaforme

    gameState.cursors = this.input.keyboard.createCursorKeys(); //permette di usare i tasti cursore
    
    //Nemici
    const aliens = this.physics.add.group(); //aggiunge un gruppo di oggetti dinamici   
    this.physics.add.collider(aliens,platforms, function(alien){
        alien.destroy(); //distrugge l'alieno quando tocca la piattaforma
        gameState.score += 10; //aumenta il punteggio di 10
        gameState.delayTime *= 0.99; //diminuisce il tempo di generazione degli alieni del 1%
        gameState.level = Math.floor(1 + (1000 - gameState.delayTime)/100); //aggiorna il livello in base al delay
        gameState.scoreText.setText('Score: ' + gameState.score); //aggiorna il testo del punteggio
        console.log(gameState.delayTime);

        gameState.levelText.setText('Level: ' + gameState.level); //aggiorna il testo del livello

        gameState.delayText.setText('Delay: ' + Math.round(gameState.delayTime)); //aggiorna il testo del delay
      // Aggiorna il delay dell'evento che genera gli alieni
        // (alienGenLoop viene dichiarato più avanti ma al momento della collisione sarà definito)
        if (typeof alienGenLoop !== 'undefined' ) {
            alienGenLoop.delay = gameState.delayTime;
        }
    }); //aggiunge la collisione tra alieni e piattaforme
    
    function alienGen() {
        let xCoord = Math.random() * 450; //genera una coordinata x casuale
        let alienType = Phaser.Math.Between(1, 3); //genera un numero casuale tra 1 e 3
        switch(alienType) { 
            case 1:
                aliens.create(xCoord, 10, 'alien1').setScale(0.5); //crea un alieno del tipo 1
                break;
            case 2:
                aliens.create(xCoord, 10, 'alien2').setScale(0.5); //crea un alieno del tipo 2
                break;
            case 3:
                aliens.create(xCoord, 10, 'alien3').setScale(0.5); //crea un alieno del tipo 3
                break;
        }   
        //aliens.create(xCoord, 10, 'alien1').setScale(0.5); //crea un alieno alla coordinata x casuale
    
    }
  
    
    //alienGen(); //genera il primo alieno subito
    const alienGenLoop = this.time.addEvent({
        //crea un loop che genera un alieno ogni 2 secondi
        delay: gameState.delayTime,
        callback: alienGen,
        callbackScope: this,
        loop: true,
    });

    //Visualizza punteggio
    gameState.scoreText = this.add.text(10, 482, 'Score: ' + gameState.score, { fontSize: '15px', fill: '#11ec09ff', fontStyle: 'bold' });
    gameState.delayText = this.add.text(150, 482, 'Delay: ' + gameState.delayTime, { fontSize: '15px', fill: '#11ec09ff', fontStyle: 'bold' });
    gameState.levelText = this.add.text(330, 482, 'Level: ' + gameState.level, { fontSize: '15px', fill: '#11ec09ff', fontStyle: 'bold' });

    this.physics.add.collider(gameState.player, aliens, () =>{
        gameState.gameOver = true; //imposta lo stato di game over
        alienGenLoop.destroy(); //ferma la generazione di alieni
        this.physics.pause(); //mette in pausa la fisica
        this.add.text(189, 250, 'Game Over', { fontSize: '15px', fill: '#11ec09ff', fontStyle: 'bold' });
        this.add.text(152, 270, 'Click to Restart', { fontSize: '15px', fill: '#11ec09ff', fontStyle: 'bold' });
    });
    
    this.input.on('pointerup', () => {
        if (!gameState.gameOver) return //se non è game over, non fare nulla
        else{
            gameState.gameOver = false; //reset dello stato di game over
            gameState.score = 0; //reset del punteggio
            gameState.delayTime = 1000; //reset del delay
            gameState.level = 1; //reset del livello
            this.scene.restart(); //riavvia la scena
        }

    });      

}


function update() {
    if (gameState.cursors.left.isDown) {
        gameState.player.setVelocityX(-160);
}
    else if (gameState.cursors.right.isDown) {
        gameState.player.setVelocityX(160);
}   else {
        gameState.player.setVelocityX(0);
}
}


const config = {
    type: Phaser.AUTO,
    width: 450,
    height: 500,
    backgroundColor: 0x000000,
    physics: {
        default: 'arcade',
        arcade: {
            gravity: {
                y: 200,
                enableBody: true,
            }
        },
        debug: false
    },
    scene: {
        create,
        preload,
        update
    }
};

var game = new Phaser.Game(config);






