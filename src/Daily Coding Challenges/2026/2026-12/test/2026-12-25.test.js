import { describe, expect, it } from 'vitest';

import { generateSnowflake } from '../2026-12-25.js';

describe('generateSnowflake', () => {
  it('generateSnowflake("* \\n *\\n* ") should return "*  *\\n ** \\n*  *"', () => {
    expect(generateSnowflake('* \n *\n* ')).toEqual('*  *\n ** \n*  *');
  });

  it('generateSnowflake("X=~") should return "X=~~=X"', () => {
    expect(generateSnowflake('X=~')).toEqual('X=~~=X');
  });

  it('generateSnowflake(" X  \\n  v \\nX--=\\n  ^ \\n X  ") should return " X    X \\n  v  v  \\nX--==--X\\n  ^  ^  \\n X    X "', () => {
    expect(generateSnowflake(' X  \n  v \nX--=\n  ^ \n X  ')).toEqual(
      ' X    X \n  v  v  \nX--==--X\n  ^  ^  \n X    X ',
    );
  });

  it('generateSnowflake("*   *\\n * * \\n* * *\\n * * \\n*   *") should return "*   **   *\\n * *  * * \\n* * ** * *\\n * *  * * \\n*   **   *"', () => {
    expect(generateSnowflake('*   *\n * * \n* * *\n * * \n*   *')).toEqual(
      '*   **   *\n * *  * * \n* * ** * *\n * *  * * \n*   **   *',
    );
  });

  it('generateSnowflake("*  -\\n * -\\n*  -") should return "*  --  *\\n * -- * \\n*  --  *"', () => {
    expect(generateSnowflake('*  -\n * -\n*  -')).toEqual(
      '*  --  *\n * -- * \n*  --  *',
    );
  });
});
