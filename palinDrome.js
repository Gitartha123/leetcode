const pelindrome = (number)=>{
    const str = number.toString()
    const arr = str.split("")
    const reverse = arr.reverse()
    const reverse_string = reverse.join('')
    if(str === reverse_string){
        return "Palindrome"
    }
    
    return "Not a palindrome"
}

console.log(pelindrome(123))


const palindrome = (number) => {
    const str = number.toString();

    let left = 0;
    let right = str.length - 1;

    while (left < right) {
        if (str[left] !== str[right]) {
            return "Not a palindrome";
        }
        left++;
        right--;
    }

    return "Palindrome";
};

console.log(palindrome(121));