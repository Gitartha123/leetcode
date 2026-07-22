const duplicate = (array)=>{
    const count = {}
    const duplicate_array = []
    for(let i=0; i < array.length; i++){
        if(count[array[i]] === undefined){
            count[array[i]] = 1
        }
        else{
            count[array[i]] = count[array[i]] + 1
        }
        
        if(count[array[i]] === 2){
            duplicate_array.push(array[i])
        }
    }
    
    return duplicate_array
}


duplicate(["apple", "banana", "apple", "orange", "banana", "grape"])