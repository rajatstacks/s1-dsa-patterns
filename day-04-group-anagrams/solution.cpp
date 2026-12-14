#include <array>
#include <string>
#include <unordered_map>
#include <vector>
using namespace std;

class Solution {
public:
    vector<vector<string>> groupAnagrams(vector<string>& strs) {
        unordered_map<string, vector<string>> res;
        for (const string& s : strs) {
            array<int, 26> count{};
            for (char c : s) {
                count[c - 'a']++;
            }
            string key;
            for (int freq : count) {
                key += to_string(freq) + '#';
            }
            res[key].push_back(s);
        }
        vector<vector<string>> ans;
        ans.reserve(res.size());
        for (auto& [_, group] : res) {
            ans.push_back(move(group));
        }
        return ans;
    }
};
