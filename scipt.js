// От 1 до 10
numbers = []
for (let i = 1; i <= 10; i++){
    numbers.push(i)
}
console.log(numbers)

// Сумма числел от 0 до 100
let sum = 0
let i = 0

while( i <= 100){
    sum += i
    i++
}
console.log(`Сумма чисел до 100: ${sum}`)



// Все простые числа до 100

simpleNumbers = []

for (i = 0; i <= 100; i++){
    count = 0
    for (j = 1; j <= 100; j++){
        if (i % j === 0 ){
            count++
        }
    }
    if (count === 2) {
        simpleNumbers.push(`${i}`)
    }
}
console.log(simpleNumbers)
