function ifelel(){
    const userAge = prompt(`Enter Your Age.`)
    const username = prompt(`What is your name..`)

if (userAge >= 0 && userAge <= 4) {
    console.log(`${username} is a kid.`);
    console.log('And he/she is playing.');
} else if (userAge >= 5 && userAge <= 17) {
    console.log(`${username} is a school student.`);
    console.log('And he/she is learning science and maths.');
} else if (userAge >= 18 && userAge <= 24) {
    console.log(`${username} is a college student.`);
    console.log('And he/she is learning computer science.');
} else if (userAge >= 25 && userAge <= 45) {
    console.log(`${username} is a working professional.`);
    console.log('And he/she is a web developer.');
} else if (userAge > 45 && userAge < 121) {
    console.log(`${username} is retired.`);
    console.log('And he/she reads newspaper.');
} else if (userAge >= 121) {
    console.log(`${username} is immortal.`);
    console.log('And he/she reads newspaper.');
} else {
    console.log('Please Enter a Valid Age');
}
alert('LooK in Concol')
}



function Sweeech(){
    const UserGrade = prompt(`Enter Your Grade.`).toUpperCase()


console.log(`Your Grade is: ${UserGrade}`);

switch (UserGrade) {
    case 'A':
        console.log(`You get %90+ makes`);
        break
    case 'B':
        console.log(`You get %80+ makes`);
        break
    case 'C':
        console.log(`You get %65+ makes`);
        break
    case 'D':
        console.log(`You get %50+ makes`);
        break
    case 'E':
        console.log(`You get %33+ makes`);
        break
    case 'F':
        console.log(`You get below %33 makes`);
        break
        default:
            console.log(`enter a Grade Pless ......`);

}
alert('LooK in Concol')
}

// let a=Math.round(Math.random()*9)
// console.log(a);

function Chekluck(){
    const LukNum=prompt(`Enter Your Favrote Number between 1 and 9.`)
    let LukiNum=(Math.min(Math.random() *2)*LukNum )
    console.log(`You Enter: ${LukNum} `);
    console.log(`Your LuckyNumber is: ${LukiNum }`);
    alert('LooK in Concol')
}



function Striconec(){
    const nnnnname ='P-01.'
    // console.log('HI My NAME IS'+' '+nnnnname);
    const stri_1= `& Hi user ${prompt(`Enter user name`) }`
    console.log('HI My NAME IS'+' '+nnnnname+' '+ stri_1);
    alert('LooK in Concol')
}
