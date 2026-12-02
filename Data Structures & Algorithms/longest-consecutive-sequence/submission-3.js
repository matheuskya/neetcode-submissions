class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    longestConsecutive(nums) {
        // let numsSet = new Set(nums)
        // let longest = 0;
        // for(const n of nums){
        //     if(!numsSet.has(n - 1)){
        //         let length = 0
        //         while(numsSet.has(n + length)){
        //             length++
        //         }
        //         longest = Math.max(length, longest)
        //     }
        // }
        // return longest
        let numsSet = new Set(nums)
        let longest = 0;
        for(const value of nums){
            if(!numsSet.has(value-1)){
                let streak = 0
                while(numsSet.has(value + streak)){
                    streak++
                }
                longest = Math.max(longest, streak)
            }
        }
        return longest
    }
}
