import { describe, expect, it } from 'vitest';

import { parseImage } from '../2026-12-24.js';

describe('parseImage', () => {
  it('parseImage("![Cute cat](cat.png)") should return \'<img src="cat.png" alt="Cute cat">\'', () => {
    expect(parseImage('![Cute cat](cat.png)')).toEqual(
      '<img src="cat.png" alt="Cute cat">',
    );
  });

  it('parseImage("![Rocket Ship](https://freecodecamp.org/cdn/rocket-ship.jpg)") should return \'<img src="https://freecodecamp.org/cdn/rocket-ship.jpg" alt="Rocket Ship">\'', () => {
    expect(
      parseImage(
        '![Rocket Ship](https://freecodecamp.org/cdn/rocket-ship.jpg)',
      ),
    ).toEqual(
      '<img src="https://freecodecamp.org/cdn/rocket-ship.jpg" alt="Rocket Ship">',
    );
  });

  it('parseImage("![Cute cats!](https://freecodecamp.org/cats.jpeg)") should return \'<img src="https://freecodecamp.org/cats.jpeg" alt="Cute cats!">\'', () => {
    expect(
      parseImage('![Cute cats!](https://freecodecamp.org/cats.jpeg)'),
    ).toEqual(
      '<img src="https://freecodecamp.org/cats.jpeg" alt="Cute cats!">',
    );
  });
});
