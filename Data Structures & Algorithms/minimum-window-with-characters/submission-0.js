class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {string}
     */
    minWindow(s, t) {
        if (s.length < t.length) return "";

        const need = new Map();
        const window = new Map();

        // Store frequency of characters in t
        for (const char of t) {
            need.set(char, (need.get(char) || 0) + 1);
        }

        const required = need.size;
        let have = 0;

        let left = 0;

        let minLength = Infinity;
        let startIndex = 0;

        for (let right = 0; right < s.length; right++) {

            const char = s[right];

            // Expand window
            if (need.has(char)) {

                window.set(
                    char,
                    (window.get(char) || 0) + 1
                );

                if (window.get(char) === need.get(char)) {
                    have++;
                }
            }

            // Shrink window when all characters are satisfied
            while (have === required) {

                const currentLength = right - left + 1;

                // Update minimum window
                if (currentLength < minLength) {
                    minLength = currentLength;
                    startIndex = left;
                }

                const leftChar = s[left];

                if (need.has(leftChar)) {

                    window.set(
                        leftChar,
                        window.get(leftChar) - 1
                    );

                    if (window.get(leftChar) < need.get(leftChar)) {
                        have--;
                    }
                }

                left++;
            }
        }

        return minLength === Infinity
            ? ""
            : s.substring(startIndex, startIndex + minLength);

    }
}
