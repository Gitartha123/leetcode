var containsDuplicate = function(nums) {
    let array = [];
    for(let i = 0;i< nums.length; i++){
        if(array[nums[i]] !== undefined){
            return true;
        }
        array[nums[i]] = i;
    }

    return false
};