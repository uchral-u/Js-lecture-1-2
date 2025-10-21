// // let person = { firstName: "John", lastname: "Doe" };
// // let numbers = (1, 2, 3, 4, 5);
// // function greet(name) {
// //   return "Hello; {name}";
// // }

// // console.log(person);
// // console.log(numbers, "hh");
// // console.log(greet);
// // console.log(typeof person);
// // console.log(typeof numbers);
// // console.log(typeof greet);

// // let too1 = 20;
// // let too2 = 10;
// // if (too2 > too1) {
// //   console.log("Too 2 ih");
// // } else if (too2 === too1) {
// //   console.log("2 too tentsu");
// // } else if (too2 < too1) {
// //   console.log("Too 1 ih");
// // }

// // Хэрэглэгчээс тоо авна
// // Хэрвээ тоо тэгш бол -> "Even"
// // Хэрвээ сондгой бол -> "Odd" гэж хэвлэнэ
// let number = window.prompt("Toogoo oruulna uu");
// if (number % 2 === 0) {
//   console.log("Even");
// } else {
//   console.log("odd");
// }
// //
// //if (number % 2 === 0) {
// //  console.log("Even");
// //} else if (number % 2 !== 0) {
// //  console.log("odd");
// //}

// // 2
// // Нэг тоо өгөгдсөн байна
// // Хэрвээ тоо > 0 бол -> "Positive"
// // Хэрвээ тоо < 0 бол -> "Negative"
// // Хэрвээ 0 бол -> "Zero" гэж хэвлэнэ
// let number2 = window.prompt("Daalgvr 2");
// if (number2 > 0) {
//   console.log("Positive");
// } else if (number2 < 0) {
//   console.log("Negative");
// } else {
//   console.log("Zero");
// }
// //3
// // Хэрэглэгчээс нас асууна
// // Хэрвээ 13-аас доош -> "Child"
// // 13–19 хооронд -> "Teenager"
// // Үүнээс дээш -> "Adult" гэж хэвлэнэ
// let number3 = window.prompt("Daalgvr 3 nasaa ouulna uu");
// if (number3 <= 13) {
//   console.log("Child");
// } else if (number3 <= 19) {
//   console.log("Teenager");
// } else {
//   console.log("Adult");
// }

// //4
// // let password = "танынууцүг"
// // Хэрвээ урт нь < 6 бол -> "Weak"
// // 6–10 хооронд бол -> "Moderate"
// // 10-аас урт бол -> "Strong"
// let password = window.prompt("password");
// if (number.length < 6) {
//   console.log("Weak");
// } else if (number.length <= 10) {
//   console.log("Moderate");
// } else {
//   console.log("Strong");
// }

// //5
// // Хэрэглэгчээс тоо авна
// // Хэрвээ 3-д хуваагддаг бол -> "Fizz"
// // Хэрвээ 5-д хуваагддаг бол -> "Buzz"
// // Хэрвээ 3 болон 5-д хоёуланд нь хуваагддаг бол -> "FizzBuzz"
// // Хэрвээ аль нь ч биш бол -> "3 эсвэл 5-д хуваагдахStrong
// let number4 = window.prompt("Daalgvr 5");
// if (number4 % 3 === 0 && number4 % 5 === 0) {
//   console.log("FizzBuzz");
// } else if (number4 % 3 === 0) {
//   console.log("Fizz");
// } else if (number4 % 5 === 0) {
//   console.log("Buzz");
// } else {
//   console.log("Strong");
// }

let player1 = window.prompt("Player 1");
let player2 = window.prompt("Player 2");

console.log("Player 1: " + player1); // "Player 1 Haich"
console.log(`Player 2: ${player2}`); // "Player 2 Haich"

if (player1 === "haich" && player2 === "daavuu") {
  console.log("Player 1 Win");
} else if (player1 === player2) {
  console.log("Tentsuu");
} else if (player1 === "haich" && player2 === "chuluu") {
  console.log("Player 2 Win");
} else if (player1 === "chuluu" && player2 === "tsaas") {
  console.log("Player 2 Win");
} else if (player1 === "chuluu" && player2 === "haich") {
  console.log("Player 1 Win");
} else if (player1 === "chuluu" && player2 === "chuluu") {
  console.log("tentsuu");
} else if (player1 === player2) {
  console.log("Player 1 Win");
} else if (player1 === "daavuu" && player2 === "haich") {
  console.log("Player 2 Win");
} else if (player1 === player2) {
  console.log("tentsuu");
}
