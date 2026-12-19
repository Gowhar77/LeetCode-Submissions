class Solution {
public:
    int maxSubArray(vector<int>& nums) {
        int sum = 0;
        int maxi = INT_MIN; // smallest possible value

        for (int i = 0; i < nums.size(); i++) {
            sum = sum + nums[i];

            if (sum > maxi) {
                maxi = sum; // save best sum till now
            }

            if (sum < 0) {
                sum = 0; // reset, start new subarray
            }
        }
        return maxi;
    }
};