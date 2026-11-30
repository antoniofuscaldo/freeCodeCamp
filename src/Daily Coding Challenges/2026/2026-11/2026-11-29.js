/**

Ball Trajectory

Today's challenge is inspired by the video game Pong, which was released November 29, 1972.

Given a matrix (array of arrays) that includes the location of the ball (2), and the previous location of the ball (1), return the matrix indices for the next location of the ball.

The ball always moves in a straight line.
The movement direction is determined by how the ball moved from 1 to 2.
The edges of the matrix are considered walls. If the ball hits a:
top or bottom wall, it bounces by reversing its vertical direction.
left or right wall, it bounces by reversing its horizontal direction.
corner, it bounces by reversing both directions.

Tests:
Waiting:1. getNextLocation([[0,0,0,0], [0,0,0,0], [0,1,2,0], [0,0,0,0]]) should return [2, 3].
Waiting:2. getNextLocation([[0,0,0,0], [0,0,1,0], [0,2,0,0], [0,0,0,0]]) should return [3, 0].
Waiting:3. getNextLocation([[0,2,0,0], [1,0,0,0], [0,0,0,0], [0,0,0,0]]) should return [1, 2].
Waiting:4. getNextLocation([[0,0,0,0], [0,0,0,0], [2,0,0,0], [0,1,0,0]]) should return [1, 1].
Waiting:5. getNextLocation([[0,0,0,0], [0,0,0,0], [0,0,1,0], [0,0,0,2]]) should return [2, 2].

*/

export function getNextLocation(matrix) {
  const rows = matrix.length;
  const cols = matrix[0].length;
  let prev, curr;

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (matrix[r][c] === 1) prev = [r, c];
      if (matrix[r][c] === 2) curr = [r, c];
    }
  }

  let dr = curr[0] - prev[0];
  let dc = curr[1] - prev[1];
  let nr = curr[0] + dr;
  let nc = curr[1] + dc;

  if (nr < 0 || nr >= rows) {
    dr = -dr;
    nr = curr[0] + dr;
  }

  if (nc < 0 || nc >= cols) {
    dc = -dc;
    nc = curr[1] + dc;
  }

  return [nr, nc];
}
