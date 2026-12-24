import { describe, expect, it } from 'vitest';

import { emailChainCount } from '../2026-12-23.js';

describe('emailChainCount', () => {
  it('emailChainCount("Re: Meeting Notes") should return 1', () => {
    expect(emailChainCount('Re: Meeting Notes')).toEqual(1);
  });

  it('emailChainCount("Meeting Notes") should return 0', () => {
    expect(emailChainCount('Meeting Notes')).toEqual(0);
  });

  it('emailChainCount("Re: re: RE: rE: Meeting Notes") should return 4', () => {
    expect(emailChainCount('Re: re: RE: rE: Meeting Notes')).toEqual(4);
  });

  it('emailChainCount("Re: Fwd: Re: Fw: Re: Meeting Notes") should return 5', () => {
    expect(emailChainCount('Re: Fwd: Re: Fw: Re: Meeting Notes')).toEqual(5);
  });

  it('emailChainCount("re:Ref:fw:re:review:FW:Re:fw:report:Re:FW:followup:re:summary:Fwd:Re:fw:NextStep:RE:FW:re:Project:Fwd:Re:fw:Notes:RE:re:Update:FWD:Re:fw:Summary") should return 23', () => {
    expect(
      emailChainCount(
        're:Ref:fw:re:review:FW:Re:fw:report:Re:FW:followup:re:summary:Fwd:Re:fw:NextStep:RE:FW:re:Project:Fwd:Re:fw:Notes:RE:re:Update:FWD:Re:fw:Summary',
      ),
    ).toEqual(23);
  });
});
