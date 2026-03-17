export function toCamelCase(a){
    let  res=""
    for (let i=0;i<a.length;i++){
        if (i === 0){
            res=res+a[i].toUpperCase()

        }
        else{
            res=res+a[i].toLowerCase()
        }
    }
    return res

}

export function convertToUpperCase(a){
    return a.toUpperCase()
}

export function convertToLowerCase(a){
    return a.toLowerCase()
}

export function reverseString(a){
    let res =""

    for (let i=0;i<a.length;i++){
        res = a[i] +res
    }
    return res;
}

export function countVowels(a){
    let count =0
    let vow ="AEIOUaeiou"
    for (let i=0;i<a.length;i++){
        if (vow.includes(a[i])){
            count+=1
        }
    }
    return count 
}