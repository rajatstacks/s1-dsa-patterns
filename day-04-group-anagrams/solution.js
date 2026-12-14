function groupAnagrams(strs) {
  const res = new Map();
  for (const s of strs) {
    const count = new Array(26).fill(0);
    for (let i = 0; i < s.length; i++) {
      count[s.charCodeAt(i) - 97]++;
    }
    const key = count.join('#');
    if (!res.has(key)) res.set(key, []);
    res.get(key).push(s);
  }
  return Array.from(res.values());
}
