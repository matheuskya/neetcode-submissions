class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
    topKFrequent(nums, k) {
        let res = Array.from({length: nums.length + 1}, ()=> [])
        let count = new Map()
        for(const value of nums){
            count.set(value, (count.get(value) || 0) + 1)
        }
        
        for(const [key, value] of count){
            console.log(key, value)
            res[value].push(key)
        }


        let answr = []
        for(let i = res.length - 1; i >= 0; i--){
            for(const value of res[i]){
                answr.push(value)
                if(answr.length == k){
                    return answr
                }
            }
        
        }
    }
}
