// vazifa-41

// function bolinsin(x, y) {
//     if (y === 0) return false;
//     return x % y === 0;
// }

// console.log(bolinsin(98, 7));


// ------------------------------------------------------------------------------

// vazifa-42

// function raqam(str) {
//     return Number(str)
// }

// console.log(raqam("18"));


// -------------------------------------------------------------------------------

// vazifa-43

// function tortYuzi(a, b) {
//      if (a <= 0 || b <= 0) return -1;
//      return a * b;
// }

// console.log(tortYuzi(3, 4));
// console.log(tortYuzi(5, 0));


// -------------------------------------------------------------------------------

// vazifa-44

// function ismFam(ism, familiya) {
//     return ism + ", " + familiya;
// }

// console.log(ismFam("John", "Doe"));


// ---------------------------------------------------------------------------------

// vazifa-45

// function bug(a){
//     if (a === true){
//         return "sad days"
//     } else {
//         return "it's a good day"
//     }
// }

// console.log(bug(false));
// console.log(bug(true));  


// ------------------------------------------------------------------------------------

// vazifa-47

// function ovozlar(ovozObj){
//     return ovozObj.upvotes - ovozObj.downvotes;
// }

// console.log(ovozlar({ upvotes: 13, downvotes: 5 }));
// console.log(ovozlar({ downvotes: 5, upvotes: 6 }));


// ----------------------------------------------------------------------------------------

// vazifa-48

// function negativ(son) {
//     return -son
// }

// console.log(negativ(15));
// console.log(negativ(20));


// ----------------------------------------------------------------------------------------

// vazifa-50

// function kinogaKirish(yosh, otaOna) {
//     return yosh >= 15 && otaOna;
// }

// console.log(kinogaKirish(16, true));  
// console.log(kinogaKirish(16, false));
// console.log(kinogaKirish(12, true));  


// ------------------------------------------------------------------------------------------

// vazifa-52

// var ism = "Donyor";
// var familiya = "Olimov";
// var natija = `${ism} ${familiya}`;

// console.log(natija);

// -----------------------------------------------------------------------------------------

// vazifa-53

// var holatiYaxshimi = true;
// var holati = holatiYaxshimi ? "yaxshi" : "yaxshi emas";

// console.log(holati); 


// --------------------------------------------------------------------------------------

// vazifa-54

// function sozUzunligi(str) {
//     return str.length % 2 === 0;
// }

// console.log(sozUzunligi("apples")); 
// console.log(sozUzunligi("pears"));  


// ------------------------------------------------------------------------------------

// vazifa-55

// function daraja(x, y) {
//     return x ** y;
// }

// console.log(daraja(5, 5));    
// console.log(daraja(3, 3));   


// -------------------------------------------------------------------------------------

// vazifa-57

// function kabisa(yil) {
//     return yil % 4 === 0 && (yil % 100 !== 0 || yil % 400 === 0);
// }

// console.log(kabisa(2020)); 
// console.log(kabisa(2021)); 
// console.log(kabisa(1968));


// ---------------------------------------------------------------------------------

// vazifa-58

// function soz(word) {
//     return word.slice(1);
// }

// console.log(soz("apple"));  
// console.log(soz("cherry")); 


// -------------------------------------------------------------------------------------

// vazifa-59

// function teskariBool(bool) {
//     return !bool;
// }

// console.log(teskariBool(true));  
// console.log(teskariBool(false)); 


// -----------------------------------------------------------------------------------

// vazifa-60

// function juftMiToqmi(son) {
//     if (son % 2 === 0) {
//         return "juft";
//     } else {
//         return "toq";
//     }
// }

// console.log(juftMiToqmi(3));   
// console.log(juftMiToqmi(146))


// ------------------------------------------------------------------------------

// vazifa-61


// function qutilar(n) {
//     return n * n;
// }

// console.log(qutilar(1)); 
// console.log(qutilar(2)); 
// console.log(qutilar(0));

// ----------------------------------------------------------------------------

// vazifa-67

// function sozSon(soz) {
//     const raqamlar = {
//         "nol": 0,
//         "bir": 1,
//         "ikki": 2,
//         "uch": 3,
//         "to'rt": 4,
//         "besh": 5,
//         "olti": 6,
//         "yetti": 7,
//         "sakkiz": 8,
//         "to'qqiz": 9
//     };

//     return raqamlar[soz];
// }

// console.log(sozSon("bir"));    
// console.log(sozSon("ikki"));   
// console.log(sozSon("uch"));    
// console.log(sozSon("nol"));    
// console.log(sozSon("to'rt")); 

// --------------------------------------------------------------------------------

// vazifa-70

function kubikchalar(a) {
    return 6 * a * a;
}

console.log(kubikchalar(1)); 
console.log(kubikchalar(2)); 
console.log(kubikchalar(3)); 