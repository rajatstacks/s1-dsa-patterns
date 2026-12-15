#include <unordered_map>
#include <vector>
using namespace std;

class Solution {
public:
    vector<int> topKFrequent(vector<int>& nums, int k) {
        unordered_map<int, int> count;
        for (int n : nums) {
            count[n]++;
        }

        vector<vector<int>> buckets(nums.size() + 1);
        for (const auto& [n, c] : count) {
            buckets[c].push_back(n);
        }

        vector<int> res;
        for (int f = static_cast<int>(buckets.size()) - 1; f > 0 && static_cast<int>(res.size()) < k; --f) {
            for (int n : buckets[f]) {
                res.push_back(n);
                if (static_cast<int>(res.size()) == k) {
                    return res;
                }
            }
        }
        return res;
    }
};
