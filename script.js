/*function constructor
var Person = function(name, yearOfBirth, job ) {
     this.name = name;
     this.yearOfBirth = yearOfBirth;
     this.job = job;
     this.calculateAge = function() {
         console.log(2025 - this.yearOfBirth);
     }
 } 
 Person.prototype.lastName = 'Smith'
 var John = new Person('John',1990,'teacher');
 John.calculateAge();
 console.log(John)
 var jane = new Person('Jane', 2016, 'lawyer')
 jane.calculateAge();



const theFunction = () => {
    const Person = {
        name: "Favour",
        age: "12",
        Job: "Teacher"
    }
    Person.school = "prime"
    console.log({ Person })
}

theFunction();*/
/*objet create 
var personProto = {
    calculateAge: function() {
        console.log(2025 - this.yearOfBirth);
    }
};

var john = Object.create(personProto);
john.name = 'John';
john.job = 'teacher';
john.yearOfBirth = 1990

var jane = Object.create(personProto,
{
    name : {value: 'Jane'},
    yearOfBirth: {value: 2016},
    job: {value: 'lawyer'}
});*/

/*primitive and object
var a = 12;
var b = a;
a = 13
console.log(a);
console.log(b);

var c = {age: 12}
var d = c;
c.age = 13;
console.log(c);
console.log(d);

var p = 2;
var o = {age: 24}
function num(pr,ob) {
    pr = 3;
    ob.age = 30;
}
num(p,o)
console.log(p);
console.log(o)*/

/*function as an argument
years = [2001,1990,2012,1997,2006]

function list(arr,fn) {
    arrRes =[]
    for (var i = 0; i < arr.length;i++) {
        arrRes.push(fn(arr[i]));
    }
    return arrRes;
}
function calc(el) {
    return 2025 - el;
    
}
function maxHR(el) {
    if (el >= 18 && el <= 81) {
        return Math.round(206.9 - (0.67 * el));
    }
    else {
        return -1;
    }
}
age = list(years,calc);
console.log(list(years,calc))
console.log(list(age,maxHR))*/

function siblings(position) {
    a = "my love";
    return function (name) {
        if (position === '2nd') {
            console.log('The very annoying ' + name + " " + a);
        }
        else if (position === '3rd') {
            console.log('the very stubborn ' + name + " " + a);
        }
        else if (position === '4th') {
            console.log('My shakara ' + name + " " + a);
        }
        else if (position === '5th') {
            console.log('beat no find trouble ' + name + " " + a);
        }
    }
}
/*function siblings(position) {
    if (position === '2nd') {
    return function(name) {
        console.log ('The very annoying ' + name +" " + a);
        }
    }
    else if (position === '3rd') {
        return function(name) {
            console.log ('the very stubborn ' + name +" " + a)
        }
    }
    else if (position === '4th') {
        return function(name) {
            console.log ('My shakara ' + name + " " + a)
        }
    }
    else if (position === '5th') {
        return function(name) {
            console.log ('beat no find trouble ' + name + " " + a)
        }
    }
    
}
Emma = siblings('2nd');
console.log(Emma('Emmanuel'));
console.log(siblings('5th')('Ifechukwu'));
console.log(siblings('4th')('Kamsiyochukwu'));
Vicdc = siblings('3rd');
console.log(Vicdc('Victor'))*/

/*closure is different from scope chain
scope chain
function outer() {
    let name = "Favour";

    function inner() {
        console.log(name);
    }

    inner(); // called while outer is still active
}
outer();

closure
function outer() {
    let name = "Favour";

    return function inner() {
        console.log(name);
    };
}

let greet = outer();  // outer finishes here
greet();              // still prints "Favour"
*/

/*function constructor
var Person = function(name, yearOfBirth, job ) {
     this.name = name;
     this.yearOfBirth = yearOfBirth;
     this.job = job;
     this.calculateAge = function() {
         console.log(2025 - this.yearOfBirth);
     }
 } 
 Person.prototype.lastName = 'Smith'
 var John = new Person('John',1990,'teacher');
 John.calculateAge();
 console.log(John)
 var jane = new Person('Jane', 2016, 'lawyer')
 jane.calculateAge();
*/

/*coding challenge my solution
var Question = function (question,answers,answer) {
    this.question = question;
    this.answers = answers;
    this.answer = answer;
}
var question1 = new Question ('Is javascript the best programming language?',['Yes','No'], 0);
var question2 = new Question ('Are you in love with her?',['Yes','No'],1);
var question3 = new Question ('What is your favourite weather?',['Rainy','Sunny','Windy'],0);
QuesArray = [question1,question2,question3]
randQues = Math.floor(Math.random()*3);
function randomQ() {
    console.log((QuesArray[randQues]).question);
    for (var i = 0; i< ((QuesArray[randQues]).answers).length;i++ ){
        console.log(i + ((QuesArray[randQues]).answers)[i]);
    }    
}
randomQ()
var userVal = parseInt(prompt('what is the curent answer?, choose attached number.'));
function correct() {
    if (userVal === (QuesArray[randQues]).answer) {
        console.log('correct answer')
    }
    else {
        console.log('wrong answer')
    }
}
correct()*/
/* Mr Jonas's Solution
(function(){
    var Question = function (question,answers,answer) {
    this.question = question;
    this.answers = answers;
    this.answer = answer;
    }
    Question.prototype.disQues() = function() {
        console.log(this.question);
        for (var i = 0; i< this.answers.length;i++ ) {
            console.log(i + ': ' + this.answers[i]);
        }
    }
    var userVal = parseInt(prompt('what is the curent answer?, choose attached number.'));
    Question.prototype.correct() = function(ans) {
        if (ans === this.answer) {
            console.log('correct answer!')
        }
        else {
            console.log('wrong answer!')
        }
    }
    var question1 = new Question ('Is javascript the best programming language?',['Yes','No'], 0);
    var question2 = new Question ('Are you in love with her?',['Yes','No'],1);
    var question3 = new Question ('What is your favourite weather?',['Rainy','Sunny','Windy'],0);
    QuesArray = [question1,question2,question3]
    randQues = Math.floor(Math.random()*3);
    QuesArray[randQues].disQues();
    QuesArray[randQues].correct(userVal);
})();*/

(function () {
    var Question = function (question, answers, answer) {
        this.question = question;
        this.answers = answers;
        this.answer = answer;
    }
    Question.prototype.disQues = function () {
        console.log(this.question);
        for (var i = 0; i < this.answers.length; i++) {
            console.log(i + ': ' + this.answers[i]);
        }
    }
    Question.prototype.correct = function (ans,callback) {
        var sc;
        if (ans === this.answer) {
            console.log('correct answer!')
            abs = callback(true);
        }
        else {
            console.log('wrong answer!')
            abs = callback(false);
        }
        this.displayScore(abs); 
    }
    
    Question.prototype.displayScore = function(score) {
        console.log('your current score is: ' + score);
        console.log('-------------------')
    }
    var question1 = new Question('Is javascript the best programming language?', ['Yes', 'No'], 0);
    var question2 = new Question('Are you in love with her?', ['Yes', 'No'], 1);
    var question3 = new Question('What is your favourite weather?', ['Rainy', 'Sunny', 'Windy'], 0);
    QuesArray = [question1, question2, question3];
    function score() {
        sc = 0;
        return function(cor) {
            if (cor) {
                sc++;
            }
            return sc;
        }
    }
    var keepScore = score();
    function nextQues() {  
        randQues = Math.floor(Math.random() * 3);
        QuesArray[randQues].disQues();
        var userVal = prompt('what is the curent answer?, choose attached number.');
        if (userVal !== 'exit') {
            QuesArray[randQues].correct(parseInt(userVal),keepScore);
         nextQues();   
        } 
    }
    nextQues();
})();

