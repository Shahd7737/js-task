// var h
// h = null
// console.log(h)

// firistName  ="shoood" , middlName="Adel" , lastName=" aHMED"
// fullName =`${firistName} ${middlName} ${lastName}`
// console.log(fullName)

// var x =10
// var y= 20
// var sum = x+y
// console.log(sum)

// var h =11
// console.log(h++)
// console.log(h)
// console.log(--h)
// var a =5
// a+=10
// console.log(a)
// var a=5
// var b=29
// console.log(a>b)

// var h="20"
// console.log(h===20)  //for value and data type
// console.log(h!=30)
// var t ="shoody"
// console.log( typeof (t))
// console.log(! (t=="shood"))
// console.log( h==20 && (t== "shoody") )
// console.log( h===20 || (t==23))


// //(condition) ? true : false      //truthy and false value
// var k=20 ;
// (k==20 && firistName== "shood")? console.log(`number=20`) : console.log (`invalid Number`)
// var p = prompt(`enter your name`);
// (p)?    console.log(`welcome ${p}`) : console(`invalid`)


// var degree =prompt( `entrer your degree`)

// if(degree != null && degree !=""){

// if(degree >=100){
//     console.log('invalid degree')
// }

// else if (degree >90) 
//      console.log(`the degree is a`) 
//     else if ( degree >80 && degree <90 )
//         console.log( `B`)
//     else if ( degree >70 && degree <80)
//         console.log(`C`) 
//     else console.log(`f`)
// }

// var cOURSES =[ 'html' ,' js' ,'ts' ]

// cOURSES.forEach(   ()=>{ element ,index ,array  
//    console.log(element) 
//  }   ) // مش بستخدمها غير على ال Array وظيفتها انها بتلف على ال array 
// cOURSES.forEach( ( item , i, array )=> {
// if (item=='js') console.log(i)

// } )

// var num =[ 10, 5, 20 , 100]
// num.forEach( ( ele ,i)=> {
// if(ele > 20) console.log()
// })
//  var element = num.find( (ele) =>{
//     if (ele>20) return ele
//     console.log(element)
// })
// var x =(num)=> num >20
//  var element = num.findIndex( (ele) =>{
//     if (ele>20) return ele
//     console.log(element)
// })

// var num = [ 10,20 ,30 ,50 ,100  ,150]  // 50  > found -200\
// var p = prompt( 'enter number' ) 
// var n =num.find(ele => ele >p)
// if (n== undefined) num.push(p)
//     console.log(num)
// var newArray =num.filter( ele => ele>50)


// var a = []
// function addElement() {
//     var p  =prompt() 
//     a.push(p)
// }
 
//  var user1 ={
//     name: 'shahd',
//     age : 21 
//  }
//  var user2 ={
//     name : "shood" ,
//     age : 22
//  }
//  var user3 ={
//     name : 'shoody' ,
//     age :23
//  }
//  var array =[ user1 ,user2 ,user3 ]
//  var num = prompt("Enter your age" ) 
// var S= array.findIndex( ele => ele.age==num)
  
//   console.log(S)
//   console.log(s)


   var users = [
      { id: 1, name: "shooooood", balance: 100 },
      { id: 2, name: "Shahd", balance: 200 }
    ];
   function numberOfUsers() {
      return users.length;
    }

  function addUser(id, name, balance) {
      users.push({ id, name, balance });
    }
    

    console.log( numberOfUsers());

    addUser(3, "Sara", 300);
    console.log(users);

     function deleteUserById(id) {
     users.splice(0, 1);
}

    deleteUserById(); 
    console.log(users);
    deleteUserById(1);
    console.log(users);

 function editUserBalanceById(id, newBalance) {
    
    var idInput = Number(prompt("5"))
    var balanceInput = Number(prompt("500"))
}
