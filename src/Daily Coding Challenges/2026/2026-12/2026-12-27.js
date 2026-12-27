/**

Rock, Paper, Scissors

Given two strings, the first representing Player 1 and the second representing Player 2, determine the winner of a match of Rock, Paper, Scissors.

The input strings will always be "Rock", "Paper", or "Scissors".
"Rock" beats "Scissors".
"Paper" beats "Rock".
"Scissors" beats "Paper".
Return:

"Player 1 wins" if Player 1 wins.
"Player 2 wins" if Player 2 wins.
"Tie" if both players choose the same option.

Tests:
Waiting:1. rockPaperScissors("Rock", "Rock") should return "Tie".
Waiting:2. rockPaperScissors("Rock", "Paper") should return "Player 2 wins".
Waiting:3. rockPaperScissors("Scissors", "Paper") should return "Player 1 wins".
Waiting:4. rockPaperScissors("Rock", "Scissors") should return "Player 1 wins".
Waiting:5. rockPaperScissors("Scissors", "Scissors") should return "Tie".
Waiting:6. rockPaperScissors("Scissors", "Rock") should return "Player 2 wins".

*/

export function rockPaperScissors(player1, player2) {
  if (player1 === player2) return 'Tie';
  const beats = { Rock: 'Scissors', Paper: 'Rock', Scissors: 'Paper' };
  return beats[player1] === player2 ? 'Player 1 wins' : 'Player 2 wins';
}
