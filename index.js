let randomNumber = Math.floor(Math.random() * 100) + 1;
let score = 0;   // یہ لائن لکھنا آپ بھول گئے ہیں
let lives = 10;  // یہ بھی چیک کر لیں کہ لکھی ہے یا نہیں
let highScore = 0; // ہائی اسکور کے لیے
// ان لائنوں کو اپنی JS فائل کے شروع میں درست کریں
const currentScoreDisplay = document.getElementById('current-score');
const highScoreDisplay = document.getElementById('high-score');
const livesDisplay = document.getElementById('lives-display');
const secretBox = document.getElementById('secret-num');
const startBtn = document.getElementById('str')
const restartBtn = document.getElementById('re')
const aboutBtn = document.getElementById('ab')
const quitBtn = document.getElementById('Q')
const userGuess = document.getElementById('userGuess')
const subBtn = document.getElementById('subBtn')
const displayMsg = document.getElementById('msg')
startBtn.addEventListener('click',function(){
    alert('Game start please Write Number!')
});
aboutBtn.addEventListener('click', function() {
    alert("Welcome to Number Ninja! \n\nThis game is developed by M. Khubaib Zafar. Your goal is to guess the secret number between 1 and 100. Good luck!")
});
restartBtn.addEventListener('click',function(){
    window.location.reload();
});
quitBtn.addEventListener('click',function(){
    alert("Thanks for playing Number Ninja! See you next time.");
})

subBtn.addEventListener('click', function() {
    // 1. چیک کرنا کہ کیا گیم پہلے ہی ختم تو نہیں ہو چکی؟
    if (lives <= 0) return;

    let guess = Number(userGuess.value);

    // 2. ان پٹ چیک کریں کہ کہیں خالی تو نہیں؟
    if (!userGuess.value) {
        displayMsg.textContent = "Please enter a number! 🔢";
        displayMsg.style.color = "orange";
        return;
    }

    // 3. اسکور بڑھائیں اور زندگیاں کم کریں
    score++;
    lives--;

    // 4. اسکرین پر اسکور اور زندگیاں اپ ڈیٹ کریں
    document.getElementById('current-score').textContent = "Current Tries: " + score;
    document.getElementById('lives-display').textContent = "Remaining Lives: " + lives;

    // 5. نمبر کا موازنہ (Comparison Logic)
    if (guess === randomNumber) {
        // --- جیت گئے! ---
        displayMsg.textContent = 'Congratulations! You guessed it! 🎉';
        displayMsg.style.color = 'green';
        
        // خفیہ نمبر دکھائیں
        const secretBox = document.getElementById('secret-num');
        secretBox.textContent = randomNumber;
        secretBox.style.backgroundColor = '#4CAF50';

        // ہائی اسکور چیک کریں
        if (highScore === 0 || score < highScore) {
            highScore = score;
            document.getElementById('high-score').textContent = "High Score: " + highScore;
        }
        
        // بٹن بند کر دیں
        //gameActive = false;
        subBtn.disabled = true;

    } else if (guess > randomNumber) {
        // --- نمبر بڑا ہے ---
        displayMsg.textContent = 'Too big! Try a smaller one. 👇';
        displayMsg.style.color = 'red';
    } else if (guess < randomNumber) {
        // --- نمبر چھوٹا ہے ---
        displayMsg.textContent = 'Too small! Try a bigger one. 👆';
        displayMsg.style.color = 'orange';
    }

    // 6. چیک کریں کہ کیا زندگیاں ختم ہو گئیں؟
    if (lives === 0 && guess !== randomNumber) {
        displayMsg.textContent = "Game Over! The number was " + randomNumber + " 💀";
        displayMsg.style.color = "black";
        subBtn.disabled = true;
        userGuess.disabled = true;
    }

    // 7. ان پٹ باکس خالی کریں
    userGuess.value = '';
});
  userGuess.value= '';
    userGuess.addEventListener('keypress',function(e) {
        if(e.key=== 'Enter')
            subBtn.click();
    })
