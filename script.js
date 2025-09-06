function mutation(arr) {

  const arr1 = arr[0].toLowerCase().split(""); 
  console.log(arr1)

  const arr2 = arr[1].toLowerCase().split("")
  console.log(arr2)

  let result = ''

  for(let i = 0; i<arr2.length; i++) {
      result = arr1.includes(arr2[i]);

      if(result == false) {
          break;
      } 
  }
  return result;
}

console.log(mutation(["hello", "hey"]));
