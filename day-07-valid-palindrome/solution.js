function isAlphaNum(ch) {
  const code = ch.charCodeAt(0);
  return (
    (code >= 48 && code <= 57) ||
    (code >= 65 && code <= 90) ||
    (code >= 97 && code <= 122)
  );
}

function isPalindrome(s) {
  let l = 0;
  let r = s.length - 1;
  while (l < r) {
    while (l < r && !isAlphaNum(s[l])) l++;
    while (l < r && !isAlphaNum(s[r])) r--;
    if (s[l].toLowerCase() !== s[r].toLowerCase()) {
      return false;
    }
    l++;
    r--;
  }
  return true;
}

if (
  isPalindrome('A man, a plan, a canal: Panama') !== true ||
  isPalindrome('Race car!') !== true ||
  isPalindrome('race a car') !== false ||
  isPalindrome(' ') !== true ||
  isPalindrome('0P') !== false
) {
  throw new Error('Day 07 Valid Palindrome JS test failed!');
}
console.log('All Day 07 Valid Palindrome JS tests passed!');
