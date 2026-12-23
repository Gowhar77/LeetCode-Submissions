class Solution {
public:
    bool isPalindrome(string s) {
        int st = 0, end = s.length() - 1;

        while (st < end) {
            // skip non-alphanumeric from left
            if (!isalnum(s[st])) {
                st++;
                continue;
            }
            // skip non-alphanumeric from right
            if (!isalnum(s[end])) {
                end--;
                continue;
            }

            // compare in lowercase
            if (tolower(s[st]) != tolower(s[end])) {
                return false;
            }
            st++;
            end--;
        }
        return true;
    }
};