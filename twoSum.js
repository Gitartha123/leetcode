var twoSum = function(nums, target) {
    const array = {};
    for(let i=0;i< nums.length;i++){
        const current_number = nums[i];
        const substacted_number = target - current_number;

        if(array[substacted_number] !== undefined){
            return [array[substacted_number],i];
        }

        array[current_number] = i;
    }
    return "No pair found !!";
};

const nums = [2,7,11,15];
const target = 9;
console.log(twoSum(nums,target))