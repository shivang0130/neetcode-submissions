class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    findMin(nums) {
        // let left=0;
        // let right = nums.length -1;
        // let mid ;
        // while(left<right){
        //     mid = Math.floor(left + (right - left) / 2);
        //     if (nums[mid] > nums[right]) {
        //         // Minimum is strictly to the right of mid
        //         left = mid + 1;
        //     } else {
        //         // Minimum is at mid or to the left of mid
        //         right = mid;
        //     }
        // }
        // return nums[left];


        return Math.min(...nums);
    }
}
