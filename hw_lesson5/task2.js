let averageGrade = 101; 
switch (true){
    case averageGrade < 60: 
        console.log ("Нeзадовільно");
        break;
    case averageGrade >= 60 && averageGrade <= 70: 
        console.log ("Задовільно");
        break;
    case averageGrade >= 71 && averageGrade <= 80: 
        console.log ("Добре");
        break;
    case averageGrade >= 81 && averageGrade <= 90: 
        console.log ("Дуже добре");
        break;
    case averageGrade >= 91 && averageGrade <= 100: 
        console.log ("Відмінно");
        break;
    default:
        console.log ("Некоректне значення");
}