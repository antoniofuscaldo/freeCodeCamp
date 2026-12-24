/**

Re: Fwd: Fw: Count

Given a string representing the subject line of an email, determine how many times the email has been forwarded or replied to.

For simplicity, consider an email forwarded or replied to if the string contains any of the following markers (case-insensitive):

"fw:"
"fwd:"
"re:"
Return the total number of occurrences of these markers.

Tests:
Waiting:1. emailChainCount("Re: Meeting Notes") should return 1.
Waiting:2. emailChainCount("Meeting Notes") should return 0.
Waiting:3. emailChainCount("Re: re: RE: rE: Meeting Notes") should return 4.
Waiting:4. emailChainCount("Re: Fwd: Re: Fw: Re: Meeting Notes") should return 5.
Waiting:5. emailChainCount("re:Ref:fw:re:review:FW:Re:fw:report:Re:FW:followup:re:summary:Fwd:Re:fw:NextStep:RE:FW:re:Project:Fwd:Re:fw:Notes:RE:re:Update:FWD:Re:fw:Summary") should return 23.

*/

export function emailChainCount(subject) {
  return (subject.match(/(?:fwd|fw|re):/gi) || []).length;
}
