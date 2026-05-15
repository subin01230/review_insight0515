//자바스크립트란? - > 웹 페이지의 동작을 구현하는 언어
//1. 변수 선언 방법 
// - 사전적 의미: 변할 수 있는 수
// - 프로그래밍에서의 의미: 데이터를 담는 공간, 새로운 데이터로 변경할 수 있음(초기화)
let empty; //변수 선언 -> 공간만 만든다.
let num = 5; //변수 선언 & 초기화 -> 공간을 만듬과 동시에 데이터를 저장한다.

// 상수란? 선언 후 변경할 수 없는 수 => pi()
const msg = "Hello JS!";

//결과확인방법: 브라우저에서 F12 -> console 탭에서 확인할 수 있다.
console.log(empty, num, msg);

//자료형
// - 기본자료형: String, Number(정수, 실수 포함), Boolean, undefined
let str = "문자열 데이터!";
let n = 5;
let isLogin = true;

// - 참조형: Object, Array, null -> 주소를 넣어주는 방법
let obj = {name:"jay", age:30, gender:true};
let array = [1,2,3];

console.log("객체데이터접근", obj.name); // key 활용
console.log("배열데이터접근", array[0]); // index 활용

//3.함수 선언 방법
//3-1. 선언문
//  - 매개변수: 함수가 호출될때 전달받은 값을 보관하는 변수
function hello(name){
    //호출? 선언한 함수를 실행한다는 의미!
    console.log("함수호출!", name+"님 안녕하세요!");
}

//함수호출 방법
// - 정의된 함수명을 소괄호를 붙여서 작성!
hello("jay");